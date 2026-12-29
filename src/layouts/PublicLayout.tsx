import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Outlet, useLocation, useOutletContext } from "react-router-dom";
import { AppointmentDialog } from "../components/AppointmentDialog";
import { MobileActionBar } from "../components/MobileActionBar";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export type PublicLayoutContext = {
  openAppointment: (treatment?: string) => void;
};
export function usePublicLayout() {
  return useOutletContext<PublicLayoutContext>();
}

export function PublicLayout({ children }: { children?: ReactNode }) {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const location = useLocation();
  const openAppointment = (treatment?: string) => {
    setSelectedTreatment(treatment ?? "");
    setAppointmentOpen(true);
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);
  return (
    <div className="min-h-screen overflow-x-hidden bg-ivory text-charcoal selection:bg-gold selection:text-charcoal">
      <SiteHeader onAppointment={() => openAppointment()} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {children ?? <Outlet context={{ openAppointment }} />}
          </motion.div>
        </AnimatePresence>
      </main>
      <SiteFooter />
      <MobileActionBar />
      <AppointmentDialog
        open={appointmentOpen}
        initialTreatment={selectedTreatment}
        onClose={() => setAppointmentOpen(false)}
      />
    </div>
  );
}
