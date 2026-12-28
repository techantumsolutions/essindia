'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { usePathname } from 'next/navigation';
import { validateAndFormatPhone } from '@/lib/phone-validation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ALL_COUNTRIES_LIST } from '@/lib/countries';
import { DEFAULT_PHONE_COUNTRY } from '@/lib/dial-codes';
import {
  FORM_COUNTRY_ERROR,
  submitErrorMessage,
  validateCompany,
  validateEmail,
  validateMessage,
  validateName,
  validatePrivacy,
  validateService,
} from '@/lib/form-validation';
import { completeFormSuccess } from '@/lib/forms/form-success';
import { PhoneField } from '@/components/ui/PhoneField';
import { ServiceSelectField } from '@/components/ui/ServiceSelectField';

const FORM_SELECT_TRIGGER_CLASS =
  'cursor-pointer [&_svg]:transition-transform [&[data-popup-open]_svg]:rotate-180';

interface ContactLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageName?: string;
  phoneRequired?: boolean;
  preview?: boolean;
}

export function ContactLeadModal({ isOpen, onClose, pageName, phoneRequired = true, preview = false }: ContactLeadModalProps) {
  const pathname = usePathname();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const [selectedCountry, setSelectedCountry] = React.useState<string>(DEFAULT_PHONE_COUNTRY);
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [selectedDialCode, setSelectedDialCode] = React.useState<string>(DEFAULT_PHONE_COUNTRY);
  const [acceptedPrivacy, setAcceptedPrivacy] = React.useState<boolean>(false);

  const filteredCountries = ALL_COUNTRIES_LIST.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDialChange = (code: string) => {
    setSelectedDialCode(code);
    if (ALL_COUNTRIES_LIST.some((c) => c.code === code)) {
      setSelectedCountry(code);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (preview) return;

    const nameCheck = validateName(formData.name);
    if (!nameCheck.isValid) {
      toast.error(nameCheck.message);
      return;
    }
    const emailCheck = validateEmail(formData.email);
    if (!emailCheck.isValid) {
      toast.error(emailCheck.message);
      return;
    }
    const phoneCheck = validateAndFormatPhone(formData.phone, selectedDialCode, phoneRequired);
    if (!phoneCheck.isValid) {
      toast.error(phoneCheck.message);
      return;
    }
    const companyCheck = validateCompany(formData.company, true);
    if (!companyCheck.isValid) {
      toast.error(companyCheck.message);
      return;
    }
    if (!selectedCountry) {
      toast.error(FORM_COUNTRY_ERROR);
      return;
    }
    const serviceCheck = validateService(formData.service);
    if (!serviceCheck.isValid) {
      toast.error(serviceCheck.message);
      return;
    }
    const messageCheck = validateMessage(formData.message, true);
    if (!messageCheck.isValid) {
      toast.error(messageCheck.message);
      return;
    }
    const privacyCheck = validatePrivacy(acceptedPrivacy);
    if (!privacyCheck.isValid) {
      toast.error(privacyCheck.message);
      return;
    }

    setIsSubmitting(true);

    try {
      const countryInfo = ALL_COUNTRIES_LIST.find((c) => c.code === selectedCountry);

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          phone: phoneCheck.e164,
          countryCode: selectedDialCode,
          country: countryInfo?.name || '',
          formType: 'contact',
          phoneRequired,
          pageName: pageName || pathname || document.title,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw Object.assign(new Error(data.error || ''), { status: res.status });
      }

      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
      });
      setSelectedCountry(DEFAULT_PHONE_COUNTRY);
      setSelectedDialCode(DEFAULT_PHONE_COUNTRY);
      setAcceptedPrivacy(false);
      onClose();
      await completeFormSuccess('contact');
    } catch (err: any) {
      toast.error(submitErrorMessage(err.status, err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-3xl w-full p-0 gap-0 overflow-hidden [&_[data-slot=dialog-close]]:text-white [&_[data-slot=dialog-close]]:hover:bg-white/10 [&_[data-slot=dialog-close]]:hover:text-white">
        <DialogHeader className="bg-[#4B2A63] px-4 pt-4 pb-3 pr-12">
          <DialogTitle className="text-white">Contact Us</DialogTitle>
          <DialogDescription className="text-white/80">
            Please fill out the form below and our team will get in touch with you shortly.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 px-4 pt-3 pb-4" noValidate>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Full Name *</label>
            <Input required name="name" value={formData.name} onChange={handleChange} placeholder="Enter Name" className="h-[38px] rounded-md border-slate-200 px-3" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Business Email *</label>
            <Input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter Email" className="h-[38px] rounded-md border-slate-200 px-3" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Phone Number{phoneRequired ? ' *' : ''}</label>
            <PhoneField
              variant="split"
              required={phoneRequired}
              name="phone"
              value={formData.phone}
              onChange={(phone) => setFormData((prev) => ({ ...prev, phone }))}
              countryCode={selectedDialCode}
              onCountryChange={handleDialChange}
              placeholder="Enter Mobile No"
              contentClassName="max-h-48"
              triggerClassName={FORM_SELECT_TRIGGER_CLASS}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Company Name *</label>
            <Input required name="company" value={formData.company} onChange={handleChange} placeholder="Enter Company Name" className="h-[38px] rounded-md border-slate-200 px-3" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Country *</label>
            <Select value={selectedCountry} onValueChange={(v) => setSelectedCountry(v || '')} onOpenChange={(open) => !open && setSearchQuery('')}>
              <SelectTrigger className={`w-full px-4 !h-[38px] rounded-md border border-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C2B6A] focus-visible:border-transparent transition-all text-sm bg-white shadow-none ${FORM_SELECT_TRIGGER_CLASS}`}>
                <SelectValue placeholder="Select Country">
                  {selectedCountry ? (
                    <span className="flex items-center">
                      <span className={`fi fi-${selectedCountry} mr-2 rounded-sm`}></span>
                      {ALL_COUNTRIES_LIST.find((c) => c.code === selectedCountry)?.name}
                    </span>
                  ) : (
                    "Select Country"
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-60 p-0" alignItemWithTrigger={false} side="bottom">
                <div className="p-2 sticky top-0 bg-white z-10 border-b border-slate-100">
                  <input
                    type="text"
                    placeholder="Search country..."
                    className="w-full px-3 py-2 text-sm outline-none border border-slate-200 rounded-md focus:border-[#5C2B6A] focus:ring-1 focus:ring-[#5C2B6A] transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (e.key === ' ') {
                        e.preventDefault();
                        setSearchQuery(prev => prev + ' ');
                      }
                    }}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                <div className="p-1">
                  {filteredCountries.length > 0 ? (
                    filteredCountries.map((country) => (
                      <SelectItem key={country.code} value={country.code} className="cursor-pointer">
                        <span className={`fi fi-${country.code} mr-2 rounded-sm`}></span>
                        {country.name}
                      </SelectItem>
                    ))
                  ) : (
                    <div className="py-4 text-center text-sm text-slate-500">No countries found</div>
                  )}
                </div>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Service *</label>
            <ServiceSelectField
              value={formData.service}
              onChange={(service) => setFormData((prev) => ({ ...prev, service }))}
              triggerClassName={FORM_SELECT_TRIGGER_CLASS}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700">Message *</label>
            <textarea 
              required
              name="message" 
              value={formData.message} 
              onChange={handleChange} 
              placeholder="Enter your message" 
              className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C2B6A] focus-visible:border-transparent transition-all disabled:cursor-not-allowed disabled:opacity-50" 
            />
          </div>
          
          <div className="pt-1 sm:col-span-2">
            <div className="flex items-center space-x-3 mb-2">
              <input
                type="checkbox"
                id="contact-privacy"
                className="w-4 h-4 rounded border-slate-300 text-[#5C2B6A] focus:ring-[#5C2B6A] cursor-pointer"
                checked={acceptedPrivacy}
                onChange={(e) => setAcceptedPrivacy(e.target.checked)}
              />
              <label htmlFor="contact-privacy" className="text-sm text-slate-600 font-medium cursor-pointer">
                You agree to our privacy policy.
              </label>
            </div>
            <p className="text-xs text-slate-500 ml-7">
              Disclaimer: This information will not be shared with anybody, it will be used for internal purposes only.
            </p>
          </div>
          
          <div className="pt-2 sm:col-span-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#4B2A63] text-white hover:bg-[#3A1F4D]" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
