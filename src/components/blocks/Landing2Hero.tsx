'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';
import { HeroTitle } from '@/components/ui/HeroTitle';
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
  validateService,
} from '@/lib/form-validation';
import { ServiceSelectField } from '@/components/ui/ServiceSelectField';


export interface BadgeItem {
  text: string;
}

export interface Landing2HeroContent {
  gradientColor1?: string;
  gradientColor2?: string;
  gradientColor3?: string;
  bgColor?: string;
  title?: string;
  titleColor?: string;
  titleGradientFrom?: string;
  titleGradientTo?: string;
  subtitle?: string;
  subtitleColor?: string;
  badges?: BadgeItem[];
  badgeBgColor?: string;
  badgeTextColor?: string;
  badgeIconBgColor?: string;
  badgeIconColor?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  primaryCtaFormType?: string;
  primaryCtaPdfUrl?: string;
  primaryCtaBgColor?: string;
  primaryCtaHoverBgColor?: string;
  primaryCtaTextColor?: string;
  primaryCtaHoverTextColor?: string;
  primaryCtaBorderColor?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
  secondaryCtaFormType?: string;
  secondaryCtaPdfUrl?: string;
  secondaryCtaBgColor?: string;
  secondaryCtaHoverBgColor?: string;
  secondaryCtaTextColor?: string;
  secondaryCtaHoverTextColor?: string;
  secondaryCtaBorderColor?: string;
  formBgColor?: string;
  formBorderColor?: string;
  formTitle?: string;
  formTitleColor?: string;
  formSubtitle?: string;
  formSubtitleColor?: string;
  formInputBgColor?: string;
  formInputTextColor?: string;
  formInputPlaceholderColor?: string;
  formInputBorderColor?: string;
  formInputFocusBorderColor?: string;
  dataNotice?: string;
  dataNoticeColor?: string;
  termsTextColor?: string;
  termsLinkColor?: string;
  checkboxColor?: string;
  formButtonText?: string;
  formButtonBgColor?: string;
  formButtonHoverBgColor?: string;
  formButtonTextColor?: string;
  formButtonHoverTextColor?: string;
  industries?: string[];
}

const DEFAULT_CONTENT: Landing2HeroContent = {
  title: 'The Most Comprehensive Project Management Software',
  subtitle: 'The preferred project management application of more than a million businesses.',
  badges: [
    { text: '4-day free trial' },
    { text: 'No credit card required' },
    { text: 'No credit card required' }
  ],
  primaryCtaText: 'GET STARTED',
  primaryCtaUrl: '#form',
  secondaryCtaText: 'BOOK A FREE DEMO',
  secondaryCtaUrl: '/contact-us',
  formTitle: 'Get a Free Trial',
  formSubtitle: 'Get Started in less than 30 seconds',
  dataNotice: 'Your data will be stored in the US data center.',
  formButtonText: 'REGISTER FOR FREE',
  formButtonBgColor: '#e52528',
  industries: [
    'Manufacturing',
    'Construction & Real Estate',
    'FMCG & Retail',
    'Healthcare & Pharma',
    'Logistics & Supply Chain',
    'IT & Services',
    'Finance & Banking',
    'Other'
  ]
};

import { getHeroBackgroundStyles } from '@/lib/utils';

export function Landing2Hero({ content }: { content?: Landing2HeroContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };

  const primaryCtaFormType = (data.primaryCtaFormType || '') as CtaFormType;
  const secondaryCtaFormType = (data.secondaryCtaFormType || '') as CtaFormType;

  const { handleClick: handlePrimaryClick, modalNode: primaryModal } = useCtaAction(
    data.primaryCtaUrl || '#form',
    primaryCtaFormType,
    data.primaryCtaPdfUrl
  ,
    isFormPhoneRequired(data as any, 'primaryCtaFormType'));

  const { handleClick: handleSecondaryClick, modalNode: secondaryModal } = useCtaAction(
    data.secondaryCtaUrl || '/contact-us',
    secondaryCtaFormType,
    data.secondaryCtaPdfUrl
  ,
    isFormPhoneRequired(data as any, 'secondaryCtaFormType'));

  const pathname = usePathname();

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    industry: '',
    email: '',
    phone: '',
    service: '',
  });

  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [phoneCountry, setPhoneCountry] = useState(DEFAULT_PHONE_COUNTRY);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nameCheck = validateName(formData.name);
    if (!nameCheck.isValid) {
      toast.error(nameCheck.message);
      return;
    }
    const companyCheck = validateCompany(formData.company, true);
    if (!companyCheck.isValid) {
      toast.error(companyCheck.message);
      return;
    }
    if (!formData.industry.trim()) {
      toast.error('Please enter your industry.');
      return;
    }
    const emailCheck = validateEmail(formData.email);
    if (!emailCheck.isValid) {
      toast.error(emailCheck.message);
      return;
    }
    const validation = validateAndFormatPhone(formData.phone, phoneCountry);
    if (!validation.isValid) {
      toast.error(validation.message);
      return;
    }
    const serviceCheck = validateService(formData.service);
    if (!serviceCheck.isValid) {
      toast.error(serviceCheck.message);
      return;
    }
    const privacyCheck = validatePrivacy(acceptedTerms);
    if (!privacyCheck.isValid) {
      toast.error(privacyCheck.message);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: validation.e164,
          countryCode: phoneCountry,
          company: formData.company,
          service: formData.service,
          message: JSON.stringify({ industry: formData.industry }),
          formType: 'landing-2',
          pageName: pathname || '',
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw Object.assign(new Error(data.error || ''), { status: res.status });
      }

      toast.success(FORM_SUCCESS_MESSAGE);
      setFormData({ name: '', company: '', industry: '', email: '', phone: '', service: '' });
      setAcceptedTerms(false);
    } catch (err: any) {
      toast.error(submitErrorMessage(err.status, err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  const badgesList = data.badges && data.badges.length > 0 ? data.badges : DEFAULT_CONTENT.badges!;
  const industriesList = data.industries && data.industries.length > 0 ? data.industries : DEFAULT_CONTENT.industries!;

  const heroStyles = getHeroBackgroundStyles(data, { backgroundColor: data.bgColor || '#3f1885' });

  return (
    <section
      className="relative overflow-hidden py-14 px-6 font-sans text-white flex items-center"
      style={heroStyles}
    >
      {/* Wave Background Pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, rgba(255,255,255,0.15) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)`
        }}
      />

      <div className="container mx-auto max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Heading, Subtitle, Checkmark Badges, CTAs */}
        <div className="lg:col-span-7 space-y-4 text-left">
          {/* Main Title */}
          {data.title && (
            (data.titleGradientFrom || data.titleGradientTo) && (data as any)?.enableTitleGradientAnimation !== false ? (
              <HeroTitle
                as="h1"
                title={data.title}
                gradientFrom={data.titleGradientFrom}
                gradientTo={data.titleGradientTo}
                enableAnimation={(data as any)?.enableTitleGradientAnimation}
                className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.15]"
              />
            ) : (
              <h1
                className="text-white text-3xl md:text-5xl font-bold tracking-tight leading-[1.15]"
                style={data.titleColor ? { color: data.titleColor } : undefined}
              >
                {data.title}
              </h1>
            )
          )}

          {/* Subtitle */}
          {data.subtitle && (
            <p
              className="text-white/90 text-base md:text-lg font-medium leading-normal max-w-2xl"
              style={data.subtitleColor ? { color: data.subtitleColor } : undefined}
            >
              {data.subtitle}
            </p>
          )}

          {/* Badges with Green Checkmarks */}
          {badgesList.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {badgesList.map((badge, idx) => {
                const badgeText = typeof badge === 'string' ? badge : (badge?.text || (badge as any)?.title || String(badge || ''));
                if (!badgeText) return null;
                return (
                  <div
                    key={idx}
                    className="inline-flex items-center gap-2 bg-white text-slate-900 px-3.5 py-1.5 rounded-md shadow-sm font-semibold text-xs md:text-sm"
                    style={{
                      ...(data.badgeBgColor ? { backgroundColor: data.badgeBgColor } : {}),
                      ...(data.badgeTextColor ? { color: data.badgeTextColor } : {}),
                    }}
                  >
                    <span
                      className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] shrink-0"
                      style={{
                        ...(data.badgeIconBgColor ? { backgroundColor: data.badgeIconBgColor } : {}),
                        ...(data.badgeIconColor ? { color: data.badgeIconColor } : {}),
                      }}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>{badgeText}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {data.primaryCtaText && (
              <a
                href={data.primaryCtaUrl || '#form'}
                onClick={primaryCtaFormType ? (e) => { e.preventDefault(); handlePrimaryClick(); } : undefined}
                style={{
                  '--l2-primary-bg': data.primaryCtaBgColor || '#f5c234',
                  '--l2-primary-hover-bg': data.primaryCtaHoverBgColor || data.primaryCtaBgColor || '#e0b028',
                  '--l2-primary-text': data.primaryCtaTextColor || '#0f172a',
                  '--l2-primary-hover-text': data.primaryCtaHoverTextColor || data.primaryCtaTextColor || '#0f172a',
                  '--l2-primary-border': data.primaryCtaBorderColor || 'transparent',
                } as React.CSSProperties}
                className="bg-[var(--l2-primary-bg)] hover:bg-[var(--l2-primary-hover-bg)] text-[var(--l2-primary-text)] hover:text-[var(--l2-primary-hover-text)] border border-[var(--l2-primary-border)] px-8 py-3.5 rounded-md font-bold text-xs md:text-sm tracking-wider uppercase transition-colors shadow-md text-center cursor-pointer"
              >
                {data.primaryCtaText}
              </a>
            )}
            {data.secondaryCtaText && (
              <a
                href={data.secondaryCtaUrl || '/contact-us'}
                onClick={secondaryCtaFormType ? (e) => { e.preventDefault(); handleSecondaryClick(); } : undefined}
                style={{
                  '--l2-secondary-bg': data.secondaryCtaBgColor || '#f5c234',
                  '--l2-secondary-hover-bg': data.secondaryCtaHoverBgColor || data.secondaryCtaBgColor || '#e0b028',
                  '--l2-secondary-text': data.secondaryCtaTextColor || '#0f172a',
                  '--l2-secondary-hover-text': data.secondaryCtaHoverTextColor || data.secondaryCtaTextColor || '#0f172a',
                  '--l2-secondary-border': data.secondaryCtaBorderColor || 'transparent',
                } as React.CSSProperties}
                className="bg-[var(--l2-secondary-bg)] hover:bg-[var(--l2-secondary-hover-bg)] text-[var(--l2-secondary-text)] hover:text-[var(--l2-secondary-hover-text)] border border-[var(--l2-secondary-border)] px-8 py-3.5 rounded-md font-bold text-xs md:text-sm tracking-wider uppercase transition-colors shadow-md text-center cursor-pointer"
              >
                {data.secondaryCtaText}
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Registration Form Card */}
        <div id="form" className="lg:col-span-5 w-full">
          <div
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-900 max-w-md mx-auto border border-slate-100"
            style={{
              ...(data.formBgColor ? { backgroundColor: data.formBgColor } : {}),
              ...(data.formBorderColor ? { borderColor: data.formBorderColor } : {}),
              '--l2-input-bg': data.formInputBgColor || '#ffffff',
              '--l2-input-text': data.formInputTextColor || '#0f172a',
              '--l2-input-placeholder': data.formInputPlaceholderColor || '#94a3b8',
              '--l2-input-border': data.formInputBorderColor || '#e2e8f0',
              '--l2-input-focus-border': data.formInputFocusBorderColor || '#3f1885',
            } as React.CSSProperties}
          >
            {/* Form Title & Subtitle */}
            <div className="text-center mb-6 space-y-1">
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-[#2e1466] tracking-tight"
                style={data.formTitleColor ? { color: data.formTitleColor } : undefined}
              >
                {data.formTitle || 'Get a Free Trial'}
              </h2>
              <p
                className="text-xs sm:text-sm font-semibold text-[#3b177d]"
                style={data.formSubtitleColor ? { color: data.formSubtitleColor } : undefined}
              >
                {data.formSubtitle || 'Get Started in less than 30 seconds'}
              </p>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Full Name Input */}
              <div>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-lg border border-[var(--l2-input-border)] bg-[var(--l2-input-bg)] text-[var(--l2-input-text)] text-sm placeholder:text-[var(--l2-input-placeholder)] focus:outline-none focus:border-[var(--l2-input-focus-border)] transition-colors"
                />
              </div>

              {/* Company Input */}
              <div>
                <input
                  type="text"
                  name="company"
                  required
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company"
                  className="w-full px-4 py-3 rounded-lg border border-[var(--l2-input-border)] bg-[var(--l2-input-bg)] text-[var(--l2-input-text)] text-sm placeholder:text-[var(--l2-input-placeholder)] focus:outline-none focus:border-[var(--l2-input-focus-border)] transition-colors"
                />
              </div>

              {/* Industry Input */}
              <div>
                <input
                  type="text"
                  name="industry"
                  required
                  value={formData.industry}
                  onChange={handleChange}
                  placeholder="Industry"
                  className="w-full px-4 py-3 rounded-lg border border-[var(--l2-input-border)] bg-[var(--l2-input-bg)] text-[var(--l2-input-text)] text-sm placeholder:text-[var(--l2-input-placeholder)] focus:outline-none focus:border-[var(--l2-input-focus-border)] transition-colors"
                />
              </div>

              {/* Email Input */}
              <div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full px-4 py-3 rounded-lg border border-[var(--l2-input-border)] bg-[var(--l2-input-bg)] text-[var(--l2-input-text)] text-sm placeholder:text-[var(--l2-input-placeholder)] focus:outline-none focus:border-[var(--l2-input-focus-border)] transition-colors"
                />
              </div>

              {/* Phone Input */}
              <div>
                <PhoneField
                  variant="attached"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={(phone) => setFormData((prev) => ({ ...prev, phone }))}
                  countryCode={phoneCountry}
                  onCountryChange={setPhoneCountry}
                  placeholder="Mobile Number"
                  triggerClassName="!h-[46px] rounded-l-lg border-[var(--l2-input-border)] bg-[var(--l2-input-bg)] text-[var(--l2-input-text)] focus-visible:ring-0 focus-visible:border-[var(--l2-input-focus-border)]"
                  inputClassName="!h-[46px] px-4 py-3 rounded-r-lg border-[var(--l2-input-border)] bg-[var(--l2-input-bg)] text-[var(--l2-input-text)] placeholder:text-[var(--l2-input-placeholder)] focus:ring-0 focus:border-[var(--l2-input-focus-border)]"
                />
              </div>

              {/* Service Select */}
              <div>
                <ServiceSelectField
                  value={formData.service}
                  onChange={(service) => setFormData((prev) => ({ ...prev, service }))}
                  triggerClassName="w-full !h-[46px] px-4 rounded-lg border border-[var(--l2-input-border)] bg-[var(--l2-input-bg)] text-[var(--l2-input-text)] text-sm shadow-none focus-visible:ring-0 focus-visible:border-[var(--l2-input-focus-border)]"
                  placeholderClassName="text-[var(--l2-input-placeholder)]"
                />
              </div>

              {/* Disclaimer & Terms */}
              <div className="space-y-2 pt-1 text-[11px] text-slate-500">
                {data.dataNotice && (
                  <p className="text-slate-400" style={data.dataNoticeColor ? { color: data.dataNoticeColor } : undefined}>
                    {data.dataNotice}
                  </p>
                )}
                <div className="flex items-start space-x-2">
                  <input
                    type="checkbox"
                    id="hero-terms"
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    style={data.checkboxColor ? { accentColor: data.checkboxColor, borderColor: data.checkboxColor } : undefined}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#3f1885] focus:ring-[#3f1885] cursor-pointer"
                  />
                  <label
                    htmlFor="hero-terms"
                    className="cursor-pointer leading-tight text-slate-600"
                    style={data.termsTextColor ? { color: data.termsTextColor } : undefined}
                  >
                    I agree to the{' '}
                    <Link
                      href="/terms-of-service"
                      className="underline font-semibold text-slate-700"
                      style={data.termsLinkColor ? { color: data.termsLinkColor } : undefined}
                    >
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/privacy-policy"
                      className="underline font-semibold text-slate-700"
                      style={data.termsLinkColor ? { color: data.termsLinkColor } : undefined}
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    '--l2-submit-bg': data.formButtonBgColor || '#e52528',
                    '--l2-submit-hover-bg': data.formButtonHoverBgColor || data.formButtonBgColor || '#e52528',
                    '--l2-submit-text': data.formButtonTextColor || '#ffffff',
                    '--l2-submit-hover-text': data.formButtonHoverTextColor || data.formButtonTextColor || '#ffffff',
                  } as React.CSSProperties}
                  className="w-full py-3.5 rounded-lg bg-[var(--l2-submit-bg)] hover:bg-[var(--l2-submit-hover-bg)] text-[var(--l2-submit-text)] hover:text-[var(--l2-submit-hover-text)] font-bold text-sm tracking-wider uppercase transition-all shadow-md hover:opacity-90 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      SUBMITTING...
                    </>
                  ) : (
                    data.formButtonText || 'REGISTER FOR FREE'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {primaryModal}
      {secondaryModal}
    </section>
  );
}

