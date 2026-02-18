import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [loanAmount, setLoanAmount] = useState(50000); 
  const [loanDuration, setLoanDuration] = useState(12); 
  const [interestRate, setInterestRate] = useState(10.8); 
  const [emiAmount, setEmiAmount] = useState(0);
  const [interestPayable, setinterestPayable] = useState(0);

  useEffect(() => {
    const monthlyInterestRate = interestRate / 100 / 12;
    const numberOfMonths = loanDuration;
    
    const emi = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths)) / (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);
    const interest = (emi * numberOfMonths) - loanAmount;

    setinterestPayable(interest.toFixed(0));
    setEmiAmount(emi.toFixed(0)); 
  }, [loanAmount, loanDuration, interestRate]);

  return (
    <div className='page1'>
      <h1>Calculate your Personal Loan EMIs</h1>
      <p>Use our Personal Loan Calculator to get insights on your loan plan! Just select an amount ranging from Rs 50,000 to Rs 50,00,000, set an approximate interest rate and loan tenure between 12 and 72 months. The Personal Loan EMI calculator will estimate the monthly EMI amount and total Interest payable till the end of the loan tenure.</p>
      <div className='container'>
        <div className='box1'>

          <div className="loanAmount">
            <label>Loan Amount</label>
            <div className="slider-value">₹{loanAmount.toLocaleString()}</div>
            <input type="range" min="50000" max="5000000" value={loanAmount} step="25000" className="slider"   
              onChange={(e) => setLoanAmount(Number(e.target.value))}
            />
            <div className="slider-labels">
              <span>₹50,000</span>
              <span>₹50,00,000</span>
            </div>
          </div>

          <div className="loanDuration">
            <label>Loan Duration (Months)</label>
            <div className="slider-value">{loanDuration.toLocaleString()}</div>
            <input type="range" min="12" max="72" value={loanDuration} step="6" className="slider"   
              onChange={(e) => setLoanDuration(Number(e.target.value))}
            />
            <div className="slider-labels" id='loan-slider'>
              <span>12 Months</span>
              <span>72 Months</span>
            </div>
          </div>

          <div className="interestRate">
            <label>Interest Rate (%)</label>
            <div className="slider-value">{interestRate.toLocaleString()}%</div>
            <input type="range" min="10.8" max="16.5" value={interestRate} step="0.05" className="slider"   
              onChange={(e) => setInterestRate(Number(e.target.value))}
            />
            <div className="slider-labels" id='interest-slider'>
              <span>10.8%</span>
              <span>16.5%</span>
            </div>
            <p id ='disclaimer'>Disclaimer*: Our Personal Loan EMI calculator offers estimated monthly instalments which are indicative and tentative and are based upon the details populated by the user. Actual loan terms and eligibility are subject to bank approval. For precise loan details, consult our representatives before decisions based on these estimates.</p>
          </div>
          
        </div>
        <div className='box2'>
          <div className="box2-box">
            <div>
            <h2>EMI Amount:</h2>
            <h1>₹{emiAmount}</h1>
            </div>
            <div>
            <h2>Interest Payable:</h2>
            <h1> ₹{interestPayable}</h1>
            </div>
          </div>
          <button> Apply for Personal Loan</button>
        </div>
  
      </div>
    </div>
  );
}

export default App;
