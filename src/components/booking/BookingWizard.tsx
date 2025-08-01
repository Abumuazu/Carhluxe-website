
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface BookingStep {
  id: number;
  title: string;
  isCompleted: boolean;
  isActive: boolean;
}

const BookingWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [vehicleInfo, setVehicleInfo] = useState({
    size: "",
    make: "",
    model: "",
    year: ""
  });

  const steps: BookingStep[] = [
    { id: 1, title: "Service", isCompleted: currentStep > 1, isActive: currentStep === 1 },
    { id: 2, title: "Vehicle", isCompleted: currentStep > 2, isActive: currentStep === 2 },
    { id: 3, title: "Date & Time", isCompleted: currentStep > 3, isActive: currentStep === 3 },
    { id: 4, title: "Contact", isCompleted: currentStep > 4, isActive: currentStep === 4 },
    { id: 5, title: "Confirmation", isCompleted: false, isActive: currentStep === 5 },
  ];

  const packages = [
    {
      id: "essential",
      name: "Essential Package",
      price: "$149",
      description: "Comprehensive exterior wash and interior cleaning for regular maintenance."
    },
    {
      id: "premium",
      name: "Premium Package",
      price: "$299",
      description: "Enhanced protection and deeper cleaning for vehicles needing extra attention."
    },
    {
      id: "ultimate",
      name: "Ultimate Package",
      price: "$599",
      description: "Our signature service for vehicles deserving the highest level of care."
    }
  ];

  const availableDates = [
    "Thu, May 29", "Fri, May 30", "Sat, May 31", "Mon, Jun 2",
    "Tue, Jun 3", "Wed, Jun 4", "Thu, Jun 5", "Fri, Jun 6",
    "Sat, Jun 7", "Mon, Jun 9", "Tue, Jun 10", "Wed, Jun 11"
  ];

  const vehicleSizes = ["Sedan", "SUV", "Exotic"];

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-12">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                step.isCompleted
                  ? "bg-luxury-accent text-navy-black"
                  : step.isActive
                  ? "bg-luxury-accent text-navy-black"
                  : "bg-white/10 text-white/50"
              }`}
            >
              {step.isCompleted ? <Check className="w-5 h-5" /> : step.id}
            </div>
            <span className={`text-sm mt-2 ${step.isActive ? "text-luxury-accent" : "text-white/70"}`}>
              {step.title}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className={`w-16 h-0.5 mx-4 ${step.isCompleted ? "bg-luxury-accent" : "bg-white/20"}`} />
          )}
        </div>
      ))}
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Select Your Service Package</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`p-6 border rounded-lg cursor-pointer transition-all duration-300 ${
                    selectedPackage === pkg.id
                      ? "border-luxury-accent bg-luxury-accent/10"
                      : "border-white/20 hover:border-white/40"
                  }`}
                >
                  <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                  <p className="text-2xl font-bold text-luxury-accent mb-4">{pkg.price}</p>
                  <p className="text-white/70 text-sm">{pkg.description}</p>
                  {pkg.id === "ultimate" && (
                    <ul className="mt-4 space-y-1 text-sm text-white/60">
                      <li>• Everything in Premium</li>
                      <li>• Multi-stage paint correction</li>
                      <li>• Ceramic coating application</li>
                      <li>• Interior sanitization</li>
                      <li>• Engine bay detailing</li>
                      <li>• 12-month protection warranty</li>
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Vehicle Information</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-white mb-3 font-medium">Vehicle Size</label>
                <div className="grid grid-cols-3 gap-4">
                  {vehicleSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setVehicleInfo({...vehicleInfo, size})}
                      className={`p-3 border rounded-lg transition-all duration-300 ${
                        vehicleInfo.size === size
                          ? "border-luxury-accent bg-luxury-accent/10 text-luxury-accent"
                          : "border-white/20 text-white/70 hover:border-white/40"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-white mb-2 font-medium">Vehicle Make</label>
                  <Input
                    placeholder="e.g., Porsche"
                    value={vehicleInfo.make}
                    onChange={(e) => setVehicleInfo({...vehicleInfo, make: e.target.value})}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 font-medium">Vehicle Model</label>
                  <Input
                    placeholder="e.g., 911"
                    value={vehicleInfo.model}
                    onChange={(e) => setVehicleInfo({...vehicleInfo, model: e.target.value})}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 font-medium">Vehicle Year</label>
                  <Input
                    placeholder="e.g., 2023"
                    value={vehicleInfo.year}
                    onChange={(e) => setVehicleInfo({...vehicleInfo, year: e.target.value})}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Select Date & Time</h2>
            <div className="mb-6">
              <div className="flex items-center gap-2 text-luxury-accent mb-4">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Available Dates</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {availableDates.map((date) => (
                  <button
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`p-3 border rounded-lg transition-all duration-300 text-sm ${
                      selectedDate === date
                        ? "border-luxury-accent bg-luxury-accent/10 text-luxury-accent"
                        : "border-white/20 text-white/70 hover:border-white/40"
                    }`}
                  >
                    {date}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Contact Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white mb-2 font-medium">First Name</label>
                <Input className="bg-white/5 border-white/20 text-white placeholder:text-white/50" />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Last Name</label>
                <Input className="bg-white/5 border-white/20 text-white placeholder:text-white/50" />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Email</label>
                <Input type="email" className="bg-white/5 border-white/20 text-white placeholder:text-white/50" />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Phone</label>
                <Input type="tel" className="bg-white/5 border-white/20 text-white placeholder:text-white/50" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Address</label>
                <Input className="bg-white/5 border-white/20 text-white placeholder:text-white/50" />
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-luxury-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-navy-black" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h2>
            <p className="text-white/70 mb-8">
              Thank you for choosing CARHLUXE. We've sent a confirmation email with all the details.
            </p>
            <Button className="luxury-button-primary">
              View Booking Details
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="min-h-screen bg-navy-black py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="font-luxury text-5xl md:text-6xl font-bold text-white mb-4">
            Book Your <span className="text-luxury-accent">Appointment</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Schedule your luxury vehicle detailing session with our simple booking process. 
            Select your preferred service, date, and time.
          </p>
        </div>

        <StepIndicator />

        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="mb-12"
        >
          {renderStepContent()}
        </motion.div>

        {currentStep < 5 && (
          <div className="flex justify-between max-w-4xl mx-auto">
            <Button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="luxury-button flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>

            <Button
              onClick={nextStep}
              className="luxury-button-primary flex items-center gap-2"
              disabled={
                (currentStep === 1 && !selectedPackage) ||
                (currentStep === 2 && (!vehicleInfo.size || !vehicleInfo.make || !vehicleInfo.model || !vehicleInfo.year)) ||
                (currentStep === 3 && !selectedDate)
              }
            >
              {currentStep === 4 ? "Complete Booking" : "Continue"}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BookingWizard;
