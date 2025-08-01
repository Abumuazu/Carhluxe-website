
import Navigation from "@/components/Navigation";
import BookingWizard from "@/components/booking/BookingWizard";

const Booking = () => {
  return (
    <div className="min-h-screen luxury-gradient text-foreground">
      <Navigation />
      <BookingWizard />
    </div>
  );
};

export default Booking;
