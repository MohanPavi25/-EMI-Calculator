import { useState } from 'react';
import './EmiCalculator.css';

export default function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(5);
  const [errorMsg, setErrorMsg] = useState('');

  const validateAndUpdate = (field, value) => {
    const num = Number(value);

    if (field === 'amount') {
      setLoanAmount(value);
      setErrorMsg(value && num <= 0 ? 'Please enter a loan amount above 0.' : '');
    } else if (field === 'rate') {
      setInterestRate(value);
      setErrorMsg(value && num < 0 ? 'Interest rate cannot be less than 0.' : '');
    } else if (field === 'years') {
      setTenureYears(value);
      setErrorMsg(value && num <= 0 ? 'Tenure must be at least 1 year.' : '');
    }
  };

  const getEmiDetails = () => {
    const principal = Number(loanAmount);
    const ratePerYear = Number(interestRate);
    const totalMonths = Number(tenureYears) * 12;

    if (!principal || principal <= 0 || ratePerYear < 0 || !totalMonths || totalMonths <= 0) {
      return { monthlyEmi: 0, totalInterest: 0, totalAmount: 0 };
    }

    if (ratePerYear === 0) {
      const monthlyEmi = principal / totalMonths;
      return {
        monthlyEmi: Math.round(monthlyEmi),
        totalInterest: 0,
        totalAmount: Math.round(principal),
      };
    }

    const monthlyRate = ratePerYear / 12 / 100;
    const growthFactor = Math.pow(1 + monthlyRate, totalMonths);
    const monthlyEmi = (principal * monthlyRate * growthFactor) / (growthFactor - 1);
    const totalAmount = monthlyEmi * totalMonths;
    const totalInterest = totalAmount - principal;

    return {
      monthlyEmi: Math.round(monthlyEmi),
      totalInterest: Math.round(totalInterest),
      totalAmount: Math.round(totalAmount),
    };
  };

  const { monthlyEmi, totalInterest, totalAmount } = getEmiDetails();

  return (
    <div className="emi-container">
      <h2>EMI Calculator</h2>

      <div className="form-group">
        <label htmlFor="amount">Loan Amount (₹)</label>
        <input
          id="amount"
          type="number"
          value={loanAmount}
          onChange={(e) => validateAndUpdate('amount', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="rate">Annual Interest Rate (%)</label>
        <input
          id="rate"
          type="number"
          step="0.1"
          value={interestRate}
          onChange={(e) => validateAndUpdate('rate', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="years">Tenure (Years)</label>
        <input
          id="years"
          type="number"
          value={tenureYears}
          onChange={(e) => validateAndUpdate('years', e.target.value)}
        />
      </div>

      {errorMsg && <p className="error-msg">{errorMsg}</p>}

      <div className="result-box">
        <h3>Monthly EMI: ₹{monthlyEmi.toLocaleString('en-IN')}</h3>
        <p>Total Interest: ₹{totalInterest.toLocaleString('en-IN')}</p>
        <p>Total Payable: ₹{totalAmount.toLocaleString('en-IN')}</p>
      </div>
    </div>
  );
}