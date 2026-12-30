'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { Phone, Check, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { usePathname } from 'next/navigation';
import { PhoneField } from '@/components/ui/PhoneField';
import { validateAndFormatPhone } from '@/lib/phone-validation';
import { DEFAULT_PHONE_COUNTRY } from '@/lib/dial-codes';
import {
  FORM_SUCCESS_MESSAGE,
  submitErrorMessage,
  validateCompany,
  validateEmail,
  validateName,
  validatePrivacy,
  validateRequiredText,
  validateService,
} from '@/lib/form-validation';
import { ServiceSelectField } from '@/components/ui/ServiceSelectField';
import { buttonColorVars, colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-cta'];

export interface Landing1CtaContent {
  bgColor?: string;
  cardBgColor?: string;
  cardBorderColor?: string;
  leftPanelBgColor?: string;
  badge?: string;
  badgeBgColor?: string;
  badgeTextColor?: string;
  badgeBorderColor?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  descriptionColor?: string;
  whatWeGet?: string[];
  whatWeGetLabelColor?: string;
  itemCardBgColor?: string;
  itemCardBorderColor?: string;
  itemTextColor?: string;
  checkIconColor?: string;
  checkIconBgColor?: string;
  icon?: string;
  contactTitle?: string;
  contactTitleColor?: string;
  mobileNumber?: string;
  phoneColor?: string;
  contactBoxBgColor?: string;
  contactBoxBorderColor?: string;
  contactIconColor?: string;
  formTitleColor?: string;
  formLabelColor?: string;
  formInputBgColor?: string;
  formInputTextColor?: string;
  formInputBorderColor?: string;
  formButtonBgColor?: string;
  formButtonHoverBgColor?: string;
  formButtonTextColor?: string;
  formButtonHoverTextColor?: string;
  formButtonBorderColor?: string;
  noteColor?: string;
  form?: {
    title?: string;
    disclaimerText?: string;
    buttonText?: string;
    note?: string;
  };
}

const DEFAULT_CONTENT: Landing1CtaContent = {
  badge: 'GET STARTED',
  title: 'Ready to Transform Your Business?',
  description: "Book a free, no-pressure session with an ERP expert. We'll map your processes, show you a live demo tailored to your industry, and quantify your ROI.",
  whatWeGet: [
    'Free Consultation',
    'Live Demo',
    'Industry Expert',
    'ROI Assessment',
    'No Obligation'
  ],
  icon: '',
  contactTitle: 'Prefer to talk now?',
  mobileNumber: '+91 80 0000 0000',
  form: {
    title: 'Schedule your free demo',
    disclaimerText: 'I agree to the Privacy Policy and consent to be contacted about ESS ERP.',
    buttonText: 'Schedule Free Demo',
    note: 'Your data is secure and never shared.'
  }
};

export function Landing1Cta({ content }: { content?: Landing1CtaContent }) {
  const data = {
    ...DEFAULT_CONTENT,
    ...content,
    form: {
      ...DEFAULT_CONTENT.form,
      ...content?.form
    }
  };
  const pathname = usePathname();
  const badgeText = colorOr(data.badgeTextColor, COLORS.badgeTextColor);
  const inputStyle = {
    backgroundColor: colorOr(data.formInputBgColor, COLORS.formInputBgColor),
    color: colorOr(data.formInputTextColor, COLORS.formInputTextColor),
    borderColor: colorOr(data.formInputBorderColor, COLORS.formInputBorderColor),
  };
  const labelColor = colorOr(data.formLabelColor, COLORS.formLabelColor);

  // Form states
  const [name, setName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [phoneCountry, setPhoneCountry] = React.useState(DEFAULT_PHONE_COUNTRY);
  const [industry, setIndustry] = React.useState('');
  const [employees, setEmployees] = React.useState('');
  const [currentErp, setCurrentErp] = React.useState('');
  const [requirement, setRequirement] = React.useState('');
  const [service, setService] = React.useState('');
  const [agree, setAgree] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nameCheck = validateName(name);
    if (!nameCheck.isValid) {
      toast.error(nameCheck.message);
      return;
    }
    const emailCheck = validateEmail(email);
    if (!emailCheck.isValid) {
      toast.error(emailCheck.message);
      return;
    }
    const companyCheck = validateCompany(company, true);
    if (!companyCheck.isValid) {
      toast.error(companyCheck.message);
      return;
    }
    const phoneCheck = validateAndFormatPhone(phone, phoneCountry);
    if (!phoneCheck.isValid) {
      toast.error(phoneCheck.message);
      return;
    }
    const industryCheck = validateRequiredText(industry, 'Please enter your industry.');
    if (!industryCheck.isValid) {
      toast.error(industryCheck.message);
      return;
    }
    const employeesCheck = validateRequiredText(employees, 'Please enter the number of employees.');
    if (!employeesCheck.isValid) {
      toast.error(employeesCheck.message);
      return;
    }
    const currentErpCheck = validateRequiredText(currentErp, 'Please enter your current ERP.');
    if (!currentErpCheck.isValid) {
      toast.error(currentErpCheck.message);
      return;
    }
    const requirementCheck = validateRequiredText(requirement, 'Please enter your business requirement.');
    if (!requirementCheck.isValid) {
      toast.error(requirementCheck.message);
      return;
    }
    const serviceCheck = validateService(service);
    if (!serviceCheck.isValid) {
      toast.error(serviceCheck.message);
      return;
    }
    const privacyCheck = validatePrivacy(agree);
    if (!privacyCheck.isValid) {
      toast.error(privacyCheck.message);
      return;
    }

    const e164Phone = phoneCheck.e164;

    setIsSubmitting(true);
    try {
      const messagePayload = JSON.stringify({
        industry,
        employees,
        currentErp,
        requirement
      });

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: e164Phone || undefined,
          countryCode: e164Phone ? phoneCountry : undefined,
          company,
          service,
          formType: 'landing-1',
          message: messagePayload,
          pageName: pathname || ''
        })
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw Object.assign(new Error(data.error || ''), { status: res.status });
      }

      toast.success(FORM_SUCCESS_MESSAGE);
      // Reset form
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setIndustry('');
      setEmployees('');
      setCurrentErp('');
      setRequirement('');
      setService('');
      setAgree(false);
    } catch (err: any) {
      console.error(err);
      toast.error(submitErrorMessage(err.status, err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="py-12 font-sans select-none border-b border-slate-200"
      style={{ backgroundColor: colorOr(data.bgColor, COLORS.bgColor) }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div
          className="rounded-[32px] border shadow-[0_15px_50px_rgba(0,0,0,0.03)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          style={{
            backgroundColor: colorOr(data.cardBgColor, COLORS.cardBgColor),
            borderColor: colorOr(data.cardBorderColor, COLORS.cardBorderColor),
          }}
        >

          {/* Left Column */}
          <div
            className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between border-r border-slate-100"
            style={{ backgroundColor: colorOr(data.leftPanelBgColor, COLORS.leftPanelBgColor) }}
          >
            <div>
              {data.badge && (
                <span
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase w-fit mb-6 border"
                  style={{
                    color: badgeText,
                    backgroundColor: colorOr(data.badgeBgColor, COLORS.badgeBgColor),
                    borderColor: colorOr(data.badgeBorderColor, COLORS.badgeBorderColor),
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: badgeText }} />
                  {data.badge}
                </span>
              )}
              {data.title && (
                <h2
                  className="text-3xl md:text-[38px] font-extrabold tracking-tight leading-tight mb-5"
                  style={{ color: colorOr(data.titleColor, COLORS.titleColor) }}
                >
                  {data.title}
                </h2>
              )}
              {data.description && (
                <p
                  className="text-sm md:text-base leading-relaxed mb-8"
                  style={{ color: colorOr(data.descriptionColor, COLORS.descriptionColor) }}
                >
                  {data.description}
                </p>
              )}

              {/* What you get list */}
              {data.whatWeGet && data.whatWeGet.length > 0 && (
                <div className="space-y-4">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest block"
                    style={{ color: colorOr(data.whatWeGetLabelColor, COLORS.whatWeGetLabelColor) }}
                  >
                    What You Get
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {data.whatWeGet.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 border p-3 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.01)]"
                        style={{
                          backgroundColor: colorOr(data.itemCardBgColor, COLORS.itemCardBgColor),
                          borderColor: colorOr(data.itemCardBorderColor, COLORS.itemCardBorderColor),
                        }}
                      >
                        <span
                          className="w-5 h-5 rounded-full border flex items-center justify-center shrink-0"
                          style={{ backgroundColor: colorOr(data.checkIconBgColor, COLORS.checkIconBgColor) }}
                        >
                          <Check className="w-3.5 h-3.5" style={{ color: colorOr(data.checkIconColor, COLORS.checkIconColor) }} />
                        </span>
                        <span
                          className="text-xs font-bold"
                          style={{ color: colorOr(data.itemTextColor, COLORS.itemTextColor) }}
                        >
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Prefer to talk now / Contact callout */}
            {(data.mobileNumber || data.contactTitle || data.icon) && (
              <div
                className="mt-10 border rounded-2xl p-4 flex items-center gap-4"
                style={{
                  backgroundColor: colorOr(data.contactBoxBgColor, COLORS.contactBoxBgColor),
                  borderColor: colorOr(data.contactBoxBorderColor, COLORS.contactBoxBorderColor),
                }}
              >
                <div
                  className="p-2.5 rounded-xl shrink-0 flex items-center justify-center"
                  style={{
                    backgroundColor: colorOr(data.badgeBgColor, COLORS.badgeBgColor),
                    color: colorOr(data.contactIconColor, COLORS.contactIconColor),
                  }}
                >
                  {data.icon ? (
                    <UniversalMediaRenderer src={data.icon} alt="Contact Icon" className="w-5 h-5 object-contain" />
                  ) : (
                    <Phone className="w-5 h-5" />
                  )}
                </div>
                <div>
                  {data.contactTitle && (
                    <p
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: colorOr(data.contactTitleColor, COLORS.contactTitleColor) }}
                    >
                      {data.contactTitle}
                    </p>
                  )}
                  {data.mobileNumber && (
                    <a
                      href={`tel:${data.mobileNumber.replace(/\s+/g, '')}`}
                      className="text-sm font-bold hover:underline"
                      style={{ color: colorOr(data.phoneColor, COLORS.phoneColor) }}
                    >
                      {data.mobileNumber}
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column (Form) */}
          <div className="lg:col-span-7 p-8 md:p-12">
            {data.form?.title && (
              <h3
                className="text-xl font-extrabold mb-6"
                style={{ color: colorOr(data.formTitleColor, COLORS.formTitleColor) }}
              >
                {data.form.title}
              </h3>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              noValidate
              style={{
                ['--l1c-input-bg' as string]: inputStyle.backgroundColor,
                ['--l1c-input-text' as string]: inputStyle.color,
                ['--l1c-input-border' as string]: inputStyle.borderColor,
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Rahul Verma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-600/40 transition-all font-medium"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Company</label>
                  <input
                    type="text"
                    required
                    placeholder="Acme Industries"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-600/40 transition-all font-medium"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Email</label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@acme.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-600/40 transition-all font-medium"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Phone</label>
                  <PhoneField
                    variant="attached"
                    required
                    value={phone}
                    onChange={setPhone}
                    countryCode={phoneCountry}
                    onCountryChange={setPhoneCountry}
                    placeholder="90000 00000"
                    triggerClassName="!h-[42px] rounded-l-xl bg-[var(--l1c-input-bg)] border-[var(--l1c-input-border)] text-[var(--l1c-input-text)] focus-visible:ring-0 focus-visible:border-indigo-600/40"
                    inputClassName="!h-[42px] bg-[var(--l1c-input-bg)] border-[var(--l1c-input-border)] text-[var(--l1c-input-text)] rounded-r-xl px-4 py-2.5 font-medium focus:ring-0 focus:border-indigo-600/40"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Industry</label>
                  <input
                    type="text"
                    required
                    placeholder="Select industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-600/40 transition-all font-medium"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Employees</label>
                  <input
                    type="text"
                    required
                    placeholder="Select range"
                    value={employees}
                    onChange={(e) => setEmployees(e.target.value)}
                    className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-600/40 transition-all font-medium"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Current ERP</label>
                  <input
                    type="text"
                    required
                    placeholder="Select current ERP"
                    value={currentErp}
                    onChange={(e) => setCurrentErp(e.target.value)}
                    className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-600/40 transition-all font-medium"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Business Requirement</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Automate finance & inventory"
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    className="w-full border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-600/40 transition-all font-medium"
                    style={inputStyle}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: labelColor }}>Service</label>
                  <ServiceSelectField
                    value={service}
                    onChange={setService}
                    triggerClassName="w-full !h-[42px] border rounded-xl px-4 text-sm font-medium shadow-none bg-[var(--l1c-input-bg)] border-[var(--l1c-input-border)] text-[var(--l1c-input-text)] focus-visible:ring-0 focus-visible:border-indigo-600/40"
                  />
                </div>
              </div>

              {/* Checkbox & Disclaimer */}
              <div className="flex items-start gap-2.5 mt-6">
                <input
                  type="checkbox"
                  id="agree-checkbox"
                  required
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="rounded border-slate-350 text-indigo-600 focus:ring-indigo-500 mt-1 cursor-pointer w-4 h-4 shrink-0"
                />
                <label htmlFor="agree-checkbox" className="text-xs leading-normal select-none cursor-pointer" style={{ color: colorOr(data.descriptionColor, COLORS.descriptionColor) }}>
                  {data.form?.disclaimerText || 'I agree to the Privacy Policy and consent to be contacted about ESS ERP.'}
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                style={buttonColorVars('l1c-btn', {
                  bg: data.formButtonBgColor,
                  hoverBg: data.formButtonHoverBgColor,
                  text: data.formButtonTextColor,
                  hoverText: data.formButtonHoverTextColor,
                  border: data.formButtonBorderColor,
                }, {
                  bg: COLORS.formButtonBgColor,
                  hoverBg: COLORS.formButtonHoverBgColor,
                  text: COLORS.formButtonTextColor,
                  hoverText: COLORS.formButtonHoverTextColor,
                  border: COLORS.formButtonBorderColor,
                })}
                className="w-full py-3.5 px-6 rounded-2xl text-sm font-bold bg-[var(--l1c-btn-bg)] hover:bg-[var(--l1c-btn-hover-bg)] text-[var(--l1c-btn-text)] hover:text-[var(--l1c-btn-hover-text)] border border-[var(--l1c-btn-border)] disabled:opacity-60 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 mt-6 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    {data.form?.buttonText || 'Schedule Free Demo'} <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Note / Footer text */}
              {data.form?.note && (
                <div
                  className="flex items-center justify-center gap-1.5 text-[10px] mt-4 font-semibold tracking-wide"
                  style={{ color: colorOr(data.noteColor, COLORS.noteColor) }}
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  {data.form.note}
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
