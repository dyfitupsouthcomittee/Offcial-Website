import React from 'react';
import { getWebsiteSettings } from '@/lib/db';
import ContactForm from '@/components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const revalidate = 0;

export default async function ContactPage() {
  const settings = await getWebsiteSettings();

  return (
    <div className="max-w-container-max mx-auto px-gutter py-xl space-y-xl">
      {/* Page Header */}
      <div className="text-center">
        <span className="text-primary font-mono text-label-sm uppercase tracking-widest font-bold">
          GET IN TOUCH
        </span>
        <h1 className="font-display text-headline-lg font-black mt-xs mb-sm">
          Contact Us
        </h1>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Contact Form Column */}
        <div className="lg:col-span-7 bg-surface-container-low dark:bg-surface-container-low p-lg rounded-2xl border border-outline-variant/30 shadow-sm space-y-md">
          <div>
            <h2 className="font-display text-headline-md font-bold text-on-surface">
              Send a Message
            </h2>
            <p className="text-sm text-on-surface-variant dark:text-gray-400">
              Have questions or want to volunteer? Fill out the form below and we will get back to you.
            </p>
          </div>
          <ContactForm />
        </div>

        {/* Contact Details & Map Column */}
        <div className="lg:col-span-5 space-y-lg flex flex-col justify-between">
          <div className="bg-white dark:bg-surface-container-low p-lg rounded-2xl border border-outline-variant/30 shadow-sm space-y-md">
            <h2 className="font-display text-lg font-bold text-on-surface border-b border-outline-variant/20 pb-xs uppercase tracking-wider font-mono">
              Office Information
            </h2>
            
            <div className="space-y-sm text-sm text-on-surface-variant dark:text-gray-400">
              <div className="flex items-start gap-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">Address</h4>
                  <p className="text-xs">{settings.office_address}</p>
                </div>
              </div>

              <div className="flex items-start gap-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">Phone Number</h4>
                  <p className="text-xs">{settings.phone_number}</p>
                </div>
              </div>

              <div className="flex items-start gap-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">Email Address</h4>
                  <p className="text-xs">{settings.email_address}</p>
                </div>
              </div>

              <div className="flex items-start gap-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">Office Hours</h4>
                  <p className="text-xs">Mon - Sat: 10:00 AM - 05:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          {settings.google_maps_embed && (
            <div className="h-[250px] w-full rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm relative">
              <iframe
                src={settings.google_maps_embed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="DYFI Office Map Location"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
