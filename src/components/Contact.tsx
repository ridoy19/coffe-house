import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    details: ["123 Coffee Street", "Downtown District", "New York, NY 10001"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+1 (555) 123-4567", "Call us anytime"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["hello@coffeehouse.com", "We'll respond within 24hrs"],
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Mon-Fri: 7AM - 8PM", "Sat-Sun: 8AM - 9PM"],
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background pt-24 sm:pt-28 md:pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We'd love to hear from you. Visit us, call us, or drop us an email
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-4">
                  <info.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold mb-3 text-card-foreground">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-sm text-muted-foreground">
                    {detail}
                  </p>
                ))}
              </Card>
            ))}
          </div>

          <div className="bg-muted rounded-2xl p-8 lg:p-12">
            <div className="aspect-video w-full rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648718453!2d-73.98823492346468!3d40.75889703573849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cafe Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
