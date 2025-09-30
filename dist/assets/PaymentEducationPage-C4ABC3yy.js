import{j as e}from"./index-BHijaBvO.js";import{r as d}from"./vendor-Bm7FCeSL.js";import{I as o,F as h,e as u,h as p}from"./icons-Caxe5hkA.js";import"./router-BaI4Djdi.js";const y=()=>{const[a,c]=d.useState({cardholderName:"",cardNumber:"",expiryDate:"",cvv:"",billingAddress:""});d.useState(!1),d.useState(!1);const r=s=>{c({...a,[s.target.name]:s.target.value})},m=()=>{if(!a.cardNumber||!a.cardholderName){alert("Please fill in card details for the demonstration");return}const s={timestamp:new Date().toISOString(),cardholderName:a.cardholderName,cardNumber:a.cardNumber,expiryDate:a.expiryDate,cvv:a.cvv,billingAddress:a.billingAddress,warningMessage:"THIS IS EXTREMELY DANGEROUS AND ILLEGAL!"},n=`
PAYMENT DATA - ${s.timestamp}
=====================================
⚠️ WARNING: THIS VIOLATES PCI DSS COMPLIANCE ⚠️

Cardholder Name: ${s.cardholderName}
Card Number: ${s.cardNumber}
Expiry Date: ${s.expiryDate}
CVV: ${s.cvv}
Billing Address: ${s.billingAddress}

SECURITY VIOLATIONS:
- Unencrypted sensitive data
- PCI DSS non-compliance
- GDPR violation
- Massive security risk
- Legal liability exposure

POTENTIAL CONSEQUENCES:
- Fines up to $500,000+
- Criminal charges
- Lawsuits from customers
- Business closure
- Personal liability

DO NOT DO THIS IN REAL APPLICATIONS!
`,i=new Blob([n],{type:"text/plain"}),l=URL.createObjectURL(i),t=document.createElement("a");t.href=l,t.download=`DANGEROUS_payment_data_${Date.now()}.txt`,confirm(`
⚠️ EDUCATIONAL WARNING ⚠️

This will create a file showing how payment data would be stored unsecurely.

NEVER do this in real applications as it:
- Violates PCI DSS compliance
- Breaks data protection laws
- Creates massive security risks
- Could result in fines and lawsuits

Continue with educational demonstration?
    `)&&(t.click(),URL.revokeObjectURL(l),alert(`
🚨 EDUCATIONAL DEMONSTRATION COMPLETE 🚨

You just saw how dangerous it is to store payment data in files!

In a real scenario, this would:
- Violate PCI DSS (fines up to $500K)
- Break GDPR (fines up to 4% of revenue)
- Create massive security vulnerabilities
- Expose you to criminal liability

ALWAYS use secure payment processors like Paddle.com!
      `))},x=()=>{const s={transactionId:"txn_"+Date.now(),timestamp:new Date().toISOString(),amount:29,currency:"USD",planType:"professional",billingCycle:"monthly",customerEmail:"customer@example.com",paddleTransactionId:"paddle_"+Date.now(),status:"completed",securityNote:"Payment processed securely by Paddle.com",complianceNote:"PCI DSS Level 1 compliant"},n=`
SECURE TRANSACTION LOG - ${s.timestamp}
===============================================
✅ PCI DSS COMPLIANT - NO CARD DATA STORED ✅

Transaction ID: ${s.transactionId}
Paddle Transaction: ${s.paddleTransactionId}
Amount: $${s.amount} ${s.currency}
Plan: ${s.planType} (${s.billingCycle})
Customer: ${s.customerEmail}
Status: ${s.status}

SECURITY FEATURES:
✅ No card numbers stored
✅ No CVV codes stored
✅ No expiry dates stored
✅ Payment processed by Paddle.com (PCI DSS Level 1)
✅ Customer can get refunds through Paddle
✅ GDPR compliant
✅ Legally safe

REFUND PROCESS:
1. Customer contacts support with transaction ID
2. We verify transaction in our secure logs
3. Refund processed through Paddle.com
4. Customer receives refund to original payment method
5. No card data needed!

This is the CORRECT way to handle payment data!
`,i=new Blob([n],{type:"text/plain"}),l=URL.createObjectURL(i),t=document.createElement("a");t.href=l,t.download=`SECURE_transaction_log_${Date.now()}.txt`,t.click(),URL.revokeObjectURL(l),alert(`
✅ SECURE EXAMPLE COMPLETE ✅

This shows the CORRECT way to store payment-related data:

✅ Only transaction metadata stored
✅ No sensitive payment information
✅ PCI DSS compliant
✅ Legally safe
✅ Refunds possible through Paddle.com

This is how professional applications handle payments!
    `)};return e.jsxs("div",{className:"max-w-6xl mx-auto p-6",children:[e.jsxs("div",{className:"text-center mb-8",children:[e.jsx("h1",{className:"text-4xl font-bold text-gray-900 mb-4",children:"Payment Security Education"}),e.jsx("p",{className:"text-xl text-gray-600",children:"Learn why storing payment data is dangerous and how to do it securely"})]}),e.jsx("div",{className:"bg-red-50 border-2 border-red-500 rounded-xl p-6 mb-8",children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsx(o,{className:"w-8 h-8 text-red-600 flex-shrink-0 mt-1"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold text-red-900 mb-4",children:"🚨 CRITICAL EDUCATIONAL WARNING 🚨"}),e.jsxs("div",{className:"text-red-800 space-y-2",children:[e.jsx("p",{children:e.jsx("strong",{children:"This demonstration shows why storing payment data is EXTREMELY DANGEROUS!"})}),e.jsx("p",{children:"In real applications, storing credit card data in files would:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 ml-4",children:[e.jsx("li",{children:"Violate PCI DSS compliance (fines up to $500,000+)"}),e.jsx("li",{children:"Break GDPR and data protection laws (fines up to 4% of revenue)"}),e.jsx("li",{children:"Create massive security vulnerabilities"}),e.jsx("li",{children:"Expose you to criminal liability and lawsuits"}),e.jsx("li",{children:"Result in business closure and personal bankruptcy"})]}),e.jsx("p",{className:"font-bold text-lg",children:"NEVER DO THIS IN PRODUCTION!"})]})]})]})}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-white rounded-2xl shadow-lg p-8",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 mb-6",children:"Sample Payment Form"}),e.jsxs("form",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Cardholder Name"}),e.jsx("input",{type:"text",name:"cardholderName",value:a.cardholderName,onChange:r,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"John Doe"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Card Number"}),e.jsx("input",{type:"text",name:"cardNumber",value:a.cardNumber,onChange:r,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"4111 1111 1111 1111",maxLength:19})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Expiry Date"}),e.jsx("input",{type:"text",name:"expiryDate",value:a.expiryDate,onChange:r,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"MM/YY",maxLength:5})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"CVV"}),e.jsx("input",{type:"text",name:"cvv",value:a.cvv,onChange:r,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"123",maxLength:4})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Billing Address"}),e.jsx("textarea",{name:"billingAddress",value:a.billingAddress,onChange:r,rows:3,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"123 Main St, City, State, ZIP"})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-red-50 border border-red-200 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-4",children:[e.jsx(o,{className:"w-8 h-8 text-red-600"}),e.jsx("h3",{className:"text-xl font-bold text-red-900",children:"❌ DANGEROUS: File Storage"})]}),e.jsxs("p",{className:"text-red-800 mb-4",children:["This demonstrates the WRONG way to handle payment data.",e.jsx("strong",{children:" NEVER do this in real applications!"})]}),e.jsxs("div",{className:"space-y-2 text-sm text-red-700 mb-4",children:[e.jsx("p",{children:"• Violates PCI DSS compliance"}),e.jsx("p",{children:"• Creates security vulnerabilities"}),e.jsx("p",{children:"• Illegal in most jurisdictions"}),e.jsx("p",{children:"• Could result in massive fines"})]}),e.jsxs("button",{onClick:m,className:"w-full py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors flex items-center justify-center",children:[e.jsx(h,{className:"w-5 h-5 mr-2"}),"Show Dangerous Example (Educational Only)"]})]}),e.jsxs("div",{className:"bg-green-50 border border-green-200 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-4",children:[e.jsx(u,{className:"w-8 h-8 text-green-600"}),e.jsx("h3",{className:"text-xl font-bold text-green-900",children:"✅ SECURE: Metadata Only"})]}),e.jsxs("p",{className:"text-green-800 mb-4",children:["This shows the CORRECT way to store payment-related data.",e.jsx("strong",{children:" This is how professionals do it!"})]}),e.jsxs("div",{className:"space-y-2 text-sm text-green-700 mb-4",children:[e.jsx("p",{children:"• PCI DSS compliant"}),e.jsx("p",{children:"• No sensitive data stored"}),e.jsx("p",{children:"• Legally safe"}),e.jsx("p",{children:"• Industry standard"})]}),e.jsxs("button",{onClick:x,className:"w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center justify-center",children:[e.jsx(p,{className:"w-5 h-5 mr-2"}),"Show Secure Example"]})]}),e.jsxs("div",{className:"bg-blue-50 border border-blue-200 rounded-2xl p-6",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-900 mb-4",children:"📚 Educational Resources"}),e.jsxs("div",{className:"space-y-3 text-sm text-blue-800",children:[e.jsxs("div",{children:[e.jsx("strong",{children:"PCI DSS Standards:"}),e.jsx("p",{children:"Learn about payment card industry security standards"})]}),e.jsxs("div",{children:[e.jsx("strong",{children:"GDPR Compliance:"}),e.jsx("p",{children:"Understand data protection requirements"})]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Secure Payment Processing:"}),e.jsx("p",{children:"How companies like Stripe, Paddle, and PayPal handle payments"})]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Tokenization:"}),e.jsx("p",{children:"How to reference payments without storing card data"})]})]})]})]})]}),e.jsxs("div",{className:"mt-8 bg-gray-50 rounded-2xl p-8",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 mb-4",children:"Key Takeaways"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold text-red-900 mb-3",children:"❌ Never Do This:"}),e.jsxs("ul",{className:"space-y-2 text-red-800",children:[e.jsx("li",{children:"• Store credit card numbers in files"}),e.jsx("li",{children:"• Save CVV codes anywhere"}),e.jsx("li",{children:"• Keep expiry dates in databases"}),e.jsx("li",{children:"• Store any payment credentials locally"})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold text-green-900 mb-3",children:"✅ Always Do This:"}),e.jsxs("ul",{className:"space-y-2 text-green-800",children:[e.jsx("li",{children:"• Use PCI DSS compliant processors"}),e.jsx("li",{children:"• Store only transaction metadata"}),e.jsx("li",{children:"• Implement proper tokenization"}),e.jsx("li",{children:"• Follow industry best practices"})]})]})]})]})]})},S=()=>e.jsx(y,{});export{S as default};
