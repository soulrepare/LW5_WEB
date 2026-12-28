import { useCallback, useState } from 'react';
import { BookingsPage } from '../features/booking/BookingsPage';
import { ConfirmationPage } from '../features/booking/ConfirmationPage';
import { ContactModal } from '../features/booking/ContactModal';
import { SlotsModal } from '../features/booking/SlotsModal';
import { useBookings } from '../features/booking/useBookings';
import { ClassPage } from '../features/classes/ClassPage';
import { getClassById } from '../features/classes/classesData';
import type { GymClassItem } from '../features/classes/classesData';
import { ContactsPage } from '../features/contacts/ContactsPage';
import { HomePage } from '../features/home/HomePage';
import { SchedulePage } from '../features/schedule/SchedulePage';
import { ThemeToggle } from '../features/theme/ThemeToggle';
import { useTheme } from '../features/theme/useTheme';
import { Footer, Header, TabBar } from '../shared/layout';
import type { NavKey, TabKey } from '../shared/layout';
import { useHashRoute } from './useHashRoute';

type ModalStep = 'none' | 'slots' | 'contact';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { route, routeKey, navigate } = useHashRoute();
  const { bookings, addBooking, cancelBooking, getBookedCount } = useBookings();

  const [modalStep, setModalStep] = useState<ModalStep>('none');
  const [draftClass, setDraftClass] = useState<GymClassItem | null>(null);
  const [draftSessionId, setDraftSessionId] = useState<string>('');

  const handleNavTarget = useCallback(
    (target: TabKey) => {
      if (target === 'home') navigate({ page: 'home' });
      else if (target === 'schedule') navigate({ page: 'schedule', filters: {} });
      else if (target === 'bookings') navigate({ page: 'bookings' });
      else navigate({ page: 'contacts' });
    },
    [navigate],
  );

  const handleOpenSlotsModal = useCallback(
    (item: GymClassItem, sessionId?: string) => {
      setDraftClass(item);
      setDraftSessionId(sessionId ?? '');
      setModalStep('slots');
    },
    [],
  );

  const handleCloseModals = useCallback(() => {
    setModalStep('none');
  }, []);

  const handleContinueToContact = useCallback((sessionId: string) => {
    setDraftSessionId(sessionId);
    setModalStep('contact');
  }, []);

  const handleSubmitBooking = useCallback(
    (contact: { name: string; phone: string }) => {
      if (!draftClass) return;
      const session =
        draftClass.sessions.find((s) => s.id === draftSessionId) ??
        draftClass.sessions[0];
      if (!session) return;

      const record = addBooking({
        classId: draftClass.id,
        classTitle: draftClass.title,
        trainer: draftClass.trainer,
        hall: session.hall,
        durationMin: draftClass.durationMin,
        price: draftClass.price,
        sessionId: session.id,
        dateBucket: session.dateBucket,
        dateLabel: session.dateLabel,
        time: session.time,
        customerName: contact.name,
        customerPhone: contact.phone,
      });

      setModalStep('none');
      navigate({ page: 'confirmation', bookingId: record.id });
    },
    [addBooking, draftClass, draftSessionId, navigate],
  );

  const headerActive: NavKey =
    route.page === 'schedule' || route.page === 'class'
      ? 'schedule'
      : route.page === 'bookings' || route.page === 'confirmation'
        ? 'bookings'
        : route.page === 'contacts'
          ? 'contacts'
          : 'none';

  const tabActive: TabKey =
    route.page === 'home' ? 'home' : headerActive === 'none' ? 'home' : headerActive;

  const activeSession =
    draftClass?.sessions.find((s) => s.id === draftSessionId) ?? null;

  const confirmedBooking =
    route.page === 'confirmation'
      ? bookings.find((b) => b.id === route.bookingId) ?? bookings[0] ?? null
      : null;

  return (
    <div className="app-shell">
      <Header
        active={headerActive}
        bookingsCount={bookings.length}
        onNavigate={handleNavTarget}
        themeSlot={<ThemeToggle theme={theme} onToggle={toggleTheme} />}
      />

      <div key={routeKey} className="app-shell__main page-enter">
        {route.page === 'home' && (
          <HomePage
            getBookedCount={getBookedCount}
            onSearch={(filters) => navigate({ page: 'schedule', filters })}
            onOpenSchedule={() => navigate({ page: 'schedule', filters: {} })}
            onSelectClass={(id) => navigate({ page: 'class', id })}
          />
        )}

        {route.page === 'schedule' && (
          <SchedulePage
            initialFilters={route.filters}
            getBookedCount={getBookedCount}
            onGoHome={() => navigate({ page: 'home' })}
            onSelectClass={(id) => navigate({ page: 'class', id })}
            onQuickBook={handleOpenSlotsModal}
          />
        )}

        {route.page === 'class' && (
          <ClassPage
            classItem={getClassById(route.id)}
            getBookedCount={getBookedCount}
            onGoHome={() => navigate({ page: 'home' })}
            onGoSchedule={() => navigate({ page: 'schedule', filters: {} })}
            onBookSession={handleOpenSlotsModal}
          />
        )}

        {route.page === 'bookings' && (
          <BookingsPage
            bookings={bookings}
            onGoHome={() => navigate({ page: 'home' })}
            onGoSchedule={() => navigate({ page: 'schedule', filters: {} })}
            onOpenClass={(id) => navigate({ page: 'class', id })}
            onCancelBooking={cancelBooking}
          />
        )}

        {route.page === 'contacts' && (
          <ContactsPage
            onGoHome={() => navigate({ page: 'home' })}
            onGoSchedule={() => navigate({ page: 'schedule', filters: {} })}
          />
        )}

        {route.page === 'confirmation' && (
          <ConfirmationPage
            booking={confirmedBooking}
            onGoHome={() => navigate({ page: 'home' })}
            onGoBookings={() => navigate({ page: 'bookings' })}
            onGoSchedule={() => navigate({ page: 'schedule', filters: {} })}
          />
        )}
      </div>

      <Footer onNavigate={handleNavTarget} />

      <TabBar
        active={tabActive}
        bookingsCount={bookings.length}
        onNavigate={handleNavTarget}
      />

      <SlotsModal
        open={modalStep === 'slots'}
        classItem={draftClass}
        initialSessionId={draftSessionId}
        getBookedCount={getBookedCount}
        onClose={handleCloseModals}
        onContinue={handleContinueToContact}
      />

      <ContactModal
        open={modalStep === 'contact'}
        classItem={draftClass}
        session={activeSession}
        onClose={handleCloseModals}
        onBack={() => setModalStep('slots')}
        onSubmitBooking={handleSubmitBooking}
      />
    </div>
  );
}
