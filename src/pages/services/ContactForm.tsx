import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/common/button";
import { Input } from "@/components/ui/common/form/input";
import { Label } from "@/components/ui/common/form/label";
import { Textarea } from "@/components/ui/common/form/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/common/form/select";
import { FiSend } from "react-icons/fi";
import { toast } from "@/lib/toast";

interface ContactFormData {
  from_name: string;
  from_email: string;
  phone: string;
  budget: string;
  description: string;
}

interface ContactFormProps {
  onClose?: () => void;
}

export default function ContactForm({ onClose }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    from_name: "",
    from_email: "",
    phone: "",
    budget: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [phoneError, setPhoneError] = useState<string>("");

  useEffect(() => {
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    return () => observer.disconnect();
  }, []);

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear phone error when user starts typing
    if (field === "phone") {
      setPhoneError("");
    }
  };

  const validatePhoneNumber = (phone: string): boolean => {
    if (!phone || phone.trim() === "") {
      return true; // Empty is valid since it's optional
    }

    const cleaned = phone.trim().replace(/[\s\-().]/g, "");
    // Indian mobile format: optional +91, 91, or 0 prefix followed by 10 digits starting with 6-9
    return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
  };

  const handlePhoneBlur = () => {
    if (formData.phone && !validatePhoneNumber(formData.phone)) {
      setPhoneError("Please enter a valid Indian phone number (e.g. +91 98765 43210)");
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Explicit validation for required fields
    if (!formData.from_name.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter your name.",
        variant: "destructive",
        duration: 5000,
      });
      return;
    }

    if (!formData.from_email.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter your email address.",
        variant: "destructive",
        duration: 5000,
      });
      return;
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.from_email.trim())) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
        duration: 5000,
      });
      return;
    }

    if (!formData.description.trim()) {
      toast({
        title: "Validation Error",
        description: "Please describe your project.",
        variant: "destructive",
        duration: 5000,
      });
      return;
    }
    
    // Validate phone number if provided
    if (formData.phone && !validatePhoneNumber(formData.phone)) {
      setPhoneError("Please enter a valid Indian phone number (e.g. +91 98765 43210)");
      toast({
        title: "Validation Error",
        description: "Please enter a valid Indian phone number or leave it blank.",
        variant: "destructive",
        duration: 5000,
      });
      return;
    }
    
    setIsSubmitting(true);

    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
        "56083218-c310-4087-9e08-4cf34e38372a";

      const payload = new FormData();
      payload.append("access_key", accessKey);
      payload.append("subject", `New Project Inquiry from ${formData.from_name.trim()}`);
      payload.append("name", formData.from_name.trim());
      payload.append("email", formData.from_email.trim());
      payload.append("phone", formData.phone.trim() || "Not provided");
      payload.append("budget", formData.budget || "Not specified");
      payload.append("message", formData.description.trim());

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || `Web3Forms returned status ${response.status}`);
      }

      // Close modal and notify user
      onClose?.();

      toast({
        title: "Message sent successfully!",
        description: "Thanks for reaching out — I'll get back to you within 24 hours.",
        duration: 8000,
      });

      // Reset form
      setFormData({
        from_name: "",
        from_email: "",
        phone: "",
        budget: "",
        description: "",
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";

      if (import.meta.env.DEV) {
        console.error("Web3Forms Error:", error);
      }

      let userMessage = "Please try again or contact me directly at sabuj.codex@gmail.com.";
      if (errorMessage.includes("Failed to fetch") || errorMessage.includes("network")) {
        userMessage = "Network error. Please check your connection and try again.";
      }

      toast({
        title: "Error sending message",
        description: userMessage,
        variant: "destructive",
        duration: 8000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <style>{`
        @keyframes paper-plane {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-2px) rotate(-10deg);
          }
          50% {
            transform: translateY(-4px) rotate(0deg);
          }
          75% {
            transform: translateY(-2px) rotate(10deg);
          }
        }
        .paper-plane-animate {
          animation: paper-plane 2s ease-in-out infinite;
        }
      `}</style>
      <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="from_name">Name *</Label>
              <Input
                id="from_name"
                name="from_name"
                autoComplete="name"
                value={formData.from_name}
                onChange={(e) => handleInputChange("from_name", e.target.value)}
                required
                placeholder="Your full name"
                className="bg-gray-100 dark:bg-neutral-800 border-gray-300 dark:border-neutral-700 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus-visible:ring-emerald-500 focus-visible:border-emerald-500"
              />
            </div>
            <div>
              <Label htmlFor="from_email">Email *</Label>
              <Input
                id="from_email"
                name="from_email"
                type="email"
                autoComplete="email"
                value={formData.from_email}
                onChange={(e) => handleInputChange("from_email", e.target.value)}
                required
                placeholder="your.email@example.com"
                className="bg-gray-100 dark:bg-neutral-800 border-gray-300 dark:border-neutral-700 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus-visible:ring-emerald-500 focus-visible:border-emerald-500"
              />
            </div>
          </div>

          {/* Phone & Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                onBlur={handlePhoneBlur}
                placeholder="+91 98765 43210"
                className={`bg-gray-100 dark:bg-neutral-800 border-gray-300 dark:border-neutral-700 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 ${
                  phoneError ? "border-red-500 dark:border-red-500" : ""
                }`}
                aria-invalid={phoneError ? "true" : "false"}
                aria-describedby={phoneError ? "phone-error" : undefined}
              />
              {phoneError && (
                <p id="phone-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {phoneError}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="budget">Budget Range</Label>
              <Select
                name="budget"
                value={formData.budget}
                onValueChange={(value) => handleInputChange("budget", value)}
              >
                <SelectTrigger id="budget" className="bg-gray-100 dark:bg-neutral-800 border-gray-300 dark:border-neutral-700 text-gray-900 dark:text-white data-[placeholder]:text-gray-400 dark:data-[placeholder]:text-neutral-500">
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-700">
                  <SelectItem value="Under ₹10,000" className="hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer focus:bg-gray-200 dark:focus:bg-neutral-800">Under ₹10,000</SelectItem>
                  <SelectItem value="₹10,000 – ₹40,000" className="hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer focus:bg-gray-200 dark:focus:bg-neutral-800">₹10,000 – ₹40,000</SelectItem>
                  <SelectItem value="₹40,000 – ₹80,000" className="hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer focus:bg-gray-200 dark:focus:bg-neutral-800">₹40,000 – ₹80,000</SelectItem>
                  <SelectItem value="₹80,000+" className="hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer focus:bg-gray-200 dark:focus:bg-neutral-800">₹80,000+</SelectItem>
                  <SelectItem value="To be discussed" className="hover:bg-gray-200 dark:hover:bg-neutral-800 cursor-pointer focus:bg-gray-200 dark:focus:bg-neutral-800">To be discussed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Project Details */}
          <div>
            <Label htmlFor="description">Project Description *</Label>
            <Textarea
              id="description"
              name="description"
              autoComplete="off"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              required
              placeholder="Describe your project, goals, and any specific requirements..."
              rows={4}
              className="bg-gray-100 dark:bg-neutral-800 border-gray-300 dark:border-neutral-700 placeholder:text-gray-400 dark:placeholder:text-neutral-500"
            />
          </div>


          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            variant="default"
            className="w-full rounded-2xl transition-[transform,shadow] duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] focus-visible:ring-0 focus-visible:ring-offset-0"
            style={{
              backgroundColor: isDark ? 'rgb(255, 255, 255)' : 'rgb(0, 0, 0)',
              color: isDark ? 'rgb(0, 0, 0)' : 'rgb(255, 255, 255)',
            }}
            onMouseEnter={(e) => {
              if (!e.currentTarget.disabled) {
                e.currentTarget.style.backgroundColor = isDark ? 'rgb(229, 231, 235)' : 'rgb(38, 38, 38)'; // gray-200 for dark, neutral-800 for light
              }
            }}
            onMouseLeave={(e) => {
              if (!e.currentTarget.disabled) {
                e.currentTarget.style.backgroundColor = isDark ? 'rgb(255, 255, 255)' : 'rgb(0, 0, 0)';
              }
            }}
            size="lg"
          >
            {isSubmitting ? (
              <>
                <div className={`animate-spin rounded-full h-4 w-4 border-b-2 mr-2 ${isDark ? 'border-black' : 'border-white'}`}></div>
                Sending...
              </>
            ) : (
              <>
                <FiSend className="mr-2 paper-plane-animate" />
                Send Message
              </>
            )}
          </Button>
        </form>
    </div>
  );
}