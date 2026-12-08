# Loan EMI Calculator

A simple React component built with `useState` to calculate monthly loan EMI, total interest, and total payable amount with basic input validation.

## Formula
`EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]`
- `P`: Loan amount (₹)
- `r`: Monthly interest rate (`annualRate / 12 / 100`)
- `n`: Tenure in months (`years * 12`)
