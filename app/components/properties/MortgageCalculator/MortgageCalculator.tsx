'use client';

import { useState, useMemo } from 'react';
import { useTranslation } from '@/lib/i18n/LanguageContext';

interface MortgageCalculatorProps {
  priceStr: string; // e.g. "$1,250,000" or "$850,000"
}

export default function MortgageCalculator({ priceStr }: MortgageCalculatorProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  // Parse the price string to a number
  const purchasePrice = useMemo(() => {
    const cleaned = priceStr.replace(/[$,]/g, '').trim();
    const num = parseFloat(cleaned);
    return isNaN(num) ? 1000000 : num; // fallback to 1M if NaN
  }, [priceStr]);

  // Calculator states
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTermYears, setLoanTermYears] = useState(30);

  // Derived values
  const downPaymentAmount = useMemo(() => {
    return (purchasePrice * downPaymentPercent) / 100;
  }, [purchasePrice, downPaymentPercent]);

  const loanAmount = useMemo(() => {
    return purchasePrice - downPaymentAmount;
  }, [purchasePrice, downPaymentAmount]);

  const monthlyPayment = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = loanTermYears * 12;

    if (monthlyRate === 0) {
      return loanAmount / totalMonths;
    }

    const payment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);

    return isNaN(payment) ? 0 : payment;
  }, [loanAmount, interestRate, loanTermYears]);

  // Format currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="bg-white dark:bg-white/5 rounded-xl border border-mosque/10 overflow-hidden shadow-sm transition-all duration-300">
      {/* Top Banner - matching code.html style */}
      <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 bg-mosque/5">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white dark:bg-white/10 rounded-full text-mosque dark:text-primary shadow-sm flex items-center justify-center">
            <span className="material-icons">calculate</span>
          </div>
          <div>
            <h3 className="font-semibold text-nordic-dark dark:text-white">
              {t('mortgage.estimatedPayment')}
            </h3>
            <p className="text-sm text-nordic-muted">
              {t('mortgage.startingFrom')}{' '}
              <strong className="text-mosque dark:text-primary text-base font-bold">
                {formatCurrency(monthlyPayment)}
                {t('properties.perMonth')}
              </strong>{' '}
              {t('mortgage.withDown')} {downPaymentPercent}%
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="whitespace-nowrap px-5 py-2.5 bg-white dark:bg-white/10 border border-nordic-dark/10 dark:border-white/20 rounded-lg text-sm font-semibold hover:border-mosque dark:hover:border-primary transition-colors text-nordic-dark dark:text-white cursor-pointer"
        >
          {isOpen ? t('mortgage.hideCalculator') : t('mortgage.calculateMortgage')}
        </button>
      </div>

      {/* Slide down calculator panel */}
      <div
        className={`transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[500px] border-t border-mosque/10 p-6 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <h4 className="text-sm font-semibold text-nordic-dark dark:text-white uppercase tracking-wider mb-5">
          {t('mortgage.customizeLoanDetails')}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Down Payment slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-nordic-muted">
              <span>{t('mortgage.downPayment')} ({downPaymentPercent}%)</span>
              <span>{formatCurrency(downPaymentAmount)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="80"
              step="5"
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full h-1 bg-clear-day dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-mosque"
            />
          </div>

          {/* Interest Rate slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-nordic-muted">
              <span>{t('mortgage.interestRate')}</span>
              <span>{interestRate.toFixed(2)}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-1 bg-clear-day dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-mosque"
            />
          </div>

          {/* Loan Term dropdown */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-nordic-muted">
              {t('mortgage.loanTerm')}
            </label>
            <select
              value={loanTermYears}
              onChange={(e) => setLoanTermYears(Number(e.target.value))}
              className="w-full text-sm bg-clear-day dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 rounded-lg p-2.5 text-nordic-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-mosque"
            >
              <option value="15">15 {t('mortgage.fixedYears')}</option>
              <option value="20">20 {t('mortgage.fixedYears')}</option>
              <option value="30">30 {t('mortgage.fixedYears')}</option>
            </select>
          </div>
        </div>

        {/* Detailed stats */}
        <div className="mt-6 pt-5 border-t border-nordic-dark/5 dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-clear-day/40 dark:bg-white/5 rounded-lg">
            <span className="block text-[10px] text-nordic-muted uppercase tracking-wider font-semibold">
              {t('mortgage.homePrice')}
            </span>
            <span className="text-sm font-semibold text-nordic-dark dark:text-white">{formatCurrency(purchasePrice)}</span>
          </div>
          <div className="p-3 bg-clear-day/40 dark:bg-white/5 rounded-lg">
            <span className="block text-[10px] text-nordic-muted uppercase tracking-wider font-semibold">
              {t('mortgage.loanAmount')}
            </span>
            <span className="text-sm font-semibold text-nordic-dark dark:text-white">{formatCurrency(loanAmount)}</span>
          </div>
          <div className="p-3 bg-clear-day/40 dark:bg-white/5 rounded-lg">
            <span className="block text-[10px] text-nordic-muted uppercase tracking-wider font-semibold">
              {t('mortgage.downPayment')}
            </span>
            <span className="text-sm font-semibold text-nordic-dark dark:text-white">{formatCurrency(downPaymentAmount)}</span>
          </div>
          <div className="p-3 bg-clear-day/40 dark:bg-white/5 rounded-lg">
            <span className="block text-[10px] text-nordic-muted uppercase tracking-wider font-semibold">
              {t('mortgage.estMonthly')}
            </span>
            <span className="text-sm font-bold text-mosque dark:text-primary">{formatCurrency(monthlyPayment)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
