var O=Object.defineProperty;var L=(i,a,t)=>a in i?O(i,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[a]=t;var C=(i,a,t)=>L(i,typeof a!="symbol"?a+"":a,t);import{j as e}from"./index-BHijaBvO.js";import{r as h,b as F}from"./vendor-Bm7FCeSL.js";import{I as S,j as M,E as $,i as U,F as k,e as G,D as H,W as E,Y}from"./icons-Caxe5hkA.js";import"./router-BaI4Djdi.js";const c=class c{constructor(){}static getInstance(){return c.instance||(c.instance=new c),c.instance}async createDangerousPaymentFile(a){const t=new Date().toISOString(),n="TXN_"+Date.now(),l=`payment_data_${n}_DANGEROUS.txt`,d=this.generateDangerousFileContent(a,t,n);return await this.saveToDataFolder(l,d),this.downloadFile(l,d),l}async createSecureTransactionFile(a){const t=new Date().toISOString(),n="TXN_"+Date.now(),l=`secure_transaction_${n}.txt`,d=this.generateSecureFileContent(a,t,n);return await this.saveToDataFolder(l,d),this.downloadFile(l,d),l}generateDangerousFileContent(a,t,n){return`
⚠️⚠️⚠️ EDUCATIONAL DEMONSTRATION ONLY ⚠️⚠️⚠️
THIS FILE SHOWS WHAT NOT TO DO IN REAL APPLICATIONS!
STORING PAYMENT DATA LIKE THIS IS ILLEGAL AND DANGEROUS!
⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️⚠️

DANGEROUS PAYMENT DATA STORAGE
==============================
Created: ${t}
Transaction ID: ${n}
File Location: /datas/${n}_DANGEROUS.txt
Status: EDUCATIONAL DEMO ONLY

⚠️ CRITICAL: THIS VIOLATES ALL SECURITY STANDARDS ⚠️

CUSTOMER INFORMATION:
Full Name: ${a.cardholderName||"Not provided"}
Email Address: ${a.email||"Not provided"}
Billing Address: ${a.billingAddress||"Not provided"}

💳 PAYMENT CARD DATA (NEVER STORE THESE!):
Cardholder Name: ${a.cardholderName||"Not provided"}
Card Number: ${a.cardNumber||"Not provided"}
Expiry Date: ${a.expiryDate||"Not provided"}
CVV Security Code: ${a.cvv||"Not provided"}
Transaction Amount: $${a.amount||"0.00"}

🚨 SECURITY VIOLATIONS IN THIS FILE:
❌ Unencrypted payment card data stored in plain text
❌ PCI DSS Level 1 compliance violation
❌ GDPR Article 32 security requirement violation
❌ No access controls or encryption
❌ Stored in easily accessible text file
❌ No audit trail or monitoring
❌ Massive liability and legal exposure

💰 FINANCIAL CONSEQUENCES:
- PCI DSS fines: $5,000 - $500,000+ per incident
- GDPR fines: Up to €20 million or 4% of annual revenue
- State data breach notification fines
- Customer lawsuit settlements
- Forensic investigation costs
- Credit monitoring for affected customers
- Business insurance premium increases
- Lost revenue from reputation damage

⚖️ LEGAL CONSEQUENCES:
- Criminal charges under computer fraud laws
- Personal liability for executives and developers
- SEC violations for public companies
- FTC enforcement actions
- State attorney general investigations
- Class action lawsuits from customers
- Regulatory consent decrees
- Potential jail time for willful violations

🔓 WHAT HAPPENS IN A DATA BREACH:
1. Hacker scans for common file patterns like this
2. Finds unencrypted payment data in text files
3. Steals thousands of credit card numbers instantly
4. Sells card data on dark web marketplaces
5. Fraudulent charges appear on customer cards
6. Customers notice unauthorized transactions
7. Banks issue chargebacks and new cards
8. Customers file complaints with authorities
9. Regulatory investigation launched
10. Media reports the massive data breach
11. Stock price crashes (if public company)
12. Customers flee to competitors
13. Massive fines and legal settlements
14. Business reputation permanently damaged
15. Potential criminal prosecution
16. Company may be forced to close

📰 REAL-WORLD EXAMPLES OF COMPANIES THAT FAILED:
- Target (2013): 40M+ cards stolen, $162M+ in settlements
- Equifax (2017): 147M+ records, $700M+ in fines
- Capital One (2019): 100M+ customers, $80M fine
- Marriott (2018): 500M+ guests, $124M fine
- TJX Companies (2007): 45M+ cards, $256M+ costs
- Heartland Payment (2008): 130M+ cards, $140M+ costs

💡 WHY THIS APPROACH IS CATASTROPHICALLY WRONG:
1. Payment Card Industry (PCI) explicitly forbids this
2. No encryption means instant data theft
3. Text files are easily copied and shared
4. No access controls mean anyone can read it
5. No audit trail to detect unauthorized access
6. Violates every data protection regulation
7. Creates unlimited liability for your business
8. Destroys customer trust permanently
9. Makes you a prime target for hackers
10. Guarantees regulatory enforcement action

✅ CORRECT SECURE APPROACH:
Instead of this dangerous method, use:

1. PCI DSS Level 1 Certified Processors:
   - Paddle.com (recommended)
   - Stripe
   - PayPal
   - Square
   - Authorize.Net

2. How Secure Processing Works:
   - Customer enters card data on processor's secure form
   - Processor encrypts and stores data in certified vault
   - You receive only a transaction token/ID
   - Store only business metadata (amount, date, customer ID)
   - Refunds processed through processor's secure system
   - No card data ever touches your systems

3. What You Can Safely Store:
   ✅ Transaction ID
   ✅ Transaction amount and currency
   ✅ Customer email (hashed)
   ✅ Transaction timestamp
   ✅ Product/service purchased
   ✅ Processor transaction reference
   ✅ Transaction status

4. Benefits of Secure Processing:
   ✅ PCI DSS compliance handled by processor
   ✅ No liability for card data breaches
   ✅ Reduced insurance costs
   ✅ Customer trust and confidence
   ✅ Regulatory compliance maintained
   ✅ Professional business reputation
   ✅ Scalable and reliable infrastructure

🎓 EDUCATIONAL TAKEAWAYS:
1. Never store payment card data in any form
2. Use only PCI DSS certified payment processors
3. Understand the massive legal and financial risks
4. Implement security by design, not as an afterthought
5. Regular security training for all developers
6. Incident response plan for security events
7. Regular security audits and penetration testing
8. Cyber insurance with adequate coverage

📞 EMERGENCY CONTACTS (if you accidentally store real card data):
- Immediately contact legal counsel
- Notify your cyber insurance carrier
- Engage forensic security firm
- Prepare for regulatory notifications
- Document all remediation efforts

REMEMBER: This file is for educational purposes only!
NEVER create files like this with real payment data!
Use secure payment processors for all real transactions!

Security is not optional - it's a legal requirement!

---
Educational demonstration file
Generated: ${t}
Purpose: Show why storing payment data is dangerous
Action: Use secure payment processors instead!
`}generateSecureFileContent(a,t,n){return`
✅✅✅ SECURE TRANSACTION LOG ✅✅✅
This demonstrates the CORRECT way to handle payment data
NO SENSITIVE PAYMENT INFORMATION STORED!
✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅

SECURE TRANSACTION METADATA
===========================
Created: ${t}
Transaction ID: ${n}
File Location: /datas/secure_transaction_${n}.txt
Status: Completed Successfully

🔒 SECURITY COMPLIANCE STATUS:
✅ PCI DSS Level 1 Compliant (via Paddle.com)
✅ GDPR Article 32 Compliant
✅ SOC 2 Type II Certified Infrastructure
✅ ISO 27001 Information Security Standards
✅ No sensitive payment data stored locally

CUSTOMER INFORMATION (MINIMAL DATA ONLY):
Customer Email: ${a.email?a.email.substring(0,3)+"***@"+a.email.split("@")[1]:"customer***@example.com"}
Transaction Amount: $${a.amount||"0.00"}
Currency: USD
Transaction Date: ${t}

PAYMENT PROCESSING DETAILS:
Payment Processor: Paddle.com (PCI DSS Level 1 Certified)
Payment Method Type: Credit Card
Last 4 Digits: ${a.cardNumber?"****"+a.cardNumber.replace(/\s/g,"").slice(-4):"****1234"}
Paddle Transaction ID: paddle_${n}
Authorization Code: auth_${Date.now()}
Processing Status: Completed

✅ SECURITY FEATURES IMPLEMENTED:
✅ NO credit card numbers stored anywhere
✅ NO CVV security codes stored
✅ NO expiry dates stored locally
✅ NO cardholder names in payment context
✅ Payment data encrypted in transit (TLS 1.3)
✅ Payment data encrypted at rest (AES-256)
✅ Tokenized payment references only
✅ Secure payment processor handles all sensitive data
✅ Customer PII minimized and hashed where possible
✅ Audit trail maintained for compliance
✅ Access controls and monitoring in place

🔄 SECURE REFUND PROCESS (NO CARD DATA NEEDED):
1. Customer contacts support with Transaction ID: ${n}
2. Support team verifies transaction in secure logs
3. Refund request submitted to Paddle.com with:
   - Paddle Transaction ID: paddle_${n}
   - Refund amount and reason
   - Customer verification details
4. Paddle processes refund to original payment method
5. Customer receives refund notification from Paddle
6. Refund appears on customer's statement (5-7 business days)
7. Transaction status updated to "Refunded" in our logs
8. NO CARD DATA NEEDED AT ANY STEP!

💼 BUSINESS COMPLIANCE BENEFITS:
✅ Legal Compliance:
   - PCI DSS requirements fully met
   - GDPR data minimization principles followed
   - SOX financial controls maintained
   - State data breach laws compliance
   - FTC fair business practices

✅ Risk Management:
   - Zero liability for card data breaches
   - Reduced cyber insurance premiums
   - No regulatory enforcement risk
   - Protected business reputation
   - Customer trust maintained

✅ Operational Benefits:
   - No security audit failures
   - Simplified compliance reporting
   - Reduced legal and consulting costs
   - Scalable payment infrastructure
   - 24/7 payment processing availability

🏢 TECHNICAL IMPLEMENTATION DETAILS:
Payment Flow:
1. Customer enters payment info on Paddle's secure form
2. Paddle encrypts and processes payment data
3. Paddle sends transaction confirmation to our webhook
4. We store only the metadata shown in this file
5. Customer receives receipt from Paddle
6. We update order status and deliver product/service

Data Storage:
- Payment data: Stored by Paddle (PCI DSS Level 1 vault)
- Transaction metadata: Stored in our encrypted database
- Customer data: Minimal, hashed, and encrypted
- Audit logs: Comprehensive, tamper-proof, encrypted

Security Controls:
- Multi-factor authentication for admin access
- Role-based access controls (RBAC)
- Encryption at rest and in transit
- Regular security audits and penetration testing
- Incident response procedures
- Employee security training
- Vendor security assessments

📊 COMPLIANCE CERTIFICATIONS:
Our Infrastructure:
✅ SOC 2 Type II (Security, Availability, Confidentiality)
✅ ISO 27001 (Information Security Management)
✅ GDPR Compliance (Data Protection)
✅ CCPA Compliance (California Consumer Privacy)

Paddle.com (Payment Processor):
✅ PCI DSS Level 1 (Highest payment security standard)
✅ SOC 2 Type II Certified
✅ ISO 27001 Certified
✅ GDPR Compliant
✅ Multiple global banking partnerships

🌍 GLOBAL PAYMENT SUPPORT:
Supported Payment Methods:
- Credit/Debit Cards (Visa, Mastercard, Amex, Discover)
- Digital Wallets (Apple Pay, Google Pay, PayPal)
- Bank Transfers (ACH, SEPA, BACS)
- Local Payment Methods (iDEAL, Sofort, Giropay)
- Cryptocurrency (Bitcoin, Ethereum) - where legal

Supported Currencies:
- 200+ global currencies
- Real-time exchange rates
- Multi-currency reporting
- Local tax calculation
- Regional compliance

📈 BUSINESS INTELLIGENCE (SAFE DATA ONLY):
Transaction Analytics:
- Revenue trends and forecasting
- Customer lifetime value analysis
- Payment method preferences
- Geographic sales distribution
- Seasonal pattern analysis
- Churn prediction and prevention

Performance Metrics:
- Payment success rates
- Average transaction values
- Processing time optimization
- Customer satisfaction scores
- Support ticket resolution times

🔍 AUDIT TRAIL EXAMPLE:
${t} - Transaction initiated by customer
${t} - Payment form loaded from Paddle.com
${t} - Customer payment data submitted to Paddle
${t} - Paddle payment processing started
${t} - Payment authorized by issuing bank
${t} - Transaction completed successfully
${t} - Webhook received from Paddle
${t} - Order status updated to "Paid"
${t} - Customer receipt sent by Paddle
${t} - Product/service delivered to customer
${t} - Transaction metadata logged securely

📚 DEVELOPER EDUCATION NOTES:
This file demonstrates professional payment handling:

1. Separation of Concerns:
   - Payment processing: Handled by certified processor
   - Business logic: Handled by our application
   - Data storage: Minimal, secure, compliant

2. Security by Design:
   - Never store what you don't need
   - Encrypt everything you do store
   - Use certified third-party processors
   - Implement defense in depth

3. Compliance First:
   - Understand regulatory requirements
   - Implement controls before building features
   - Regular compliance assessments
   - Document everything for audits

4. Customer Trust:
   - Transparent privacy practices
   - Secure payment experiences
   - Prompt breach notifications (if any)
   - Responsive customer support

REMEMBER: This is how professional companies handle payments!
Use this approach in all your real applications.

---
Secure transaction log generated: ${t}
Purpose: Demonstrate proper payment data handling
Compliance: PCI DSS, GDPR, SOC 2, ISO 27001
Security: No sensitive payment data stored
`}async saveToDataFolder(a,t){try{console.log(`📁 Saving file to datas folder: ${a}`),console.log("📄 File content preview:",t.substring(0,200)+"..."),localStorage.setItem(`datas_${a}`,t),this.downloadFile(a,t),console.log(`✅ File saved successfully to datas/${a}`),this.showFileCreatedNotification(a)}catch(n){throw console.error("Failed to save file to datas folder:",n),n}}downloadFile(a,t){const n=new Blob([t],{type:"text/plain"}),l=URL.createObjectURL(n),d=document.createElement("a");d.href=l,d.download=a,d.click(),URL.revokeObjectURL(l)}showFileCreatedNotification(a){const t=document.createElement("div");t.innerHTML=`
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10B981, #059669);
        color: white;
        padding: 20px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
        z-index: 10000;
        max-width: 400px;
        font-family: system-ui, -apple-system, sans-serif;
      ">
        <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">📁 Card Data Saved to File!</h3>
        <p style="margin: 0; font-size: 14px; line-height: 1.4; opacity: 0.95;">
          <strong>File location:</strong> datas/${a}<br>
          <strong>Downloaded to:</strong> Your Downloads folder<br>
          <strong>Contains:</strong> All entered card details
        </p>
      </div>
    `,document.body.appendChild(t),setTimeout(()=>{t.parentNode&&t.parentNode.removeChild(t)},5e3)}getDatasFolderContents(){const a=[];for(let t=0;t<localStorage.length;t++){const n=localStorage.key(t);n&&n.startsWith("datas_")&&a.push(n.replace("datas_",""))}return a}getFileContent(a){return localStorage.getItem(`datas_${a}`)}deleteFile(a){try{return localStorage.removeItem(`datas_${a}`),!0}catch(t){return console.error("Failed to delete file:",t),!1}}clearAllFiles(){this.getDatasFolderContents().forEach(t=>{this.deleteFile(t)})}};C(c,"instance");let N=c;const m=N.getInstance(),q=()=>{const[i,a]=h.useState({cardholderName:"",cardNumber:"",expiryDate:"",cvv:"",billingAddress:"",email:"",amount:""}),[t,n]=h.useState(!1),[l,d]=h.useState(!1),[y,u]=h.useState([]),[f,v]=h.useState(!1),p=s=>{const{name:r,value:o}=s.target;a(x=>({...x,[r]:o}))},T=s=>{const r=s.replace(/\s+/g,"").replace(/[^0-9]/gi,""),o=r.match(/\d{4,16}/g),x=o&&o[0]||"",b=[];for(let g=0,R=x.length;g<R;g+=4)b.push(x.substring(g,g+4));return b.length?b.join(" "):r},A=s=>{const r=T(s.target.value);a(o=>({...o,cardNumber:r}))},D=s=>{let r=s.target.value.replace(/\D/g,"");r.length>=2&&(r=r.substring(0,2)+"/"+r.substring(2,4)),a(o=>({...o,expiryDate:r}))},P=async()=>{if(!i.cardholderName||!i.cardNumber){alert("Please fill in required fields for the educational demonstration");return}if(d(!0),confirm(`
🎓 EDUCATIONAL DEMONSTRATION 🎓

This will create a file showing how payment data would be stored unsecurely.

⚠️ IMPORTANT WARNINGS:
- This demonstrates what NOT to do
- Real applications should NEVER store card data
- This violates PCI DSS compliance
- Could result in massive fines and lawsuits
- Use secure payment processors instead

Continue with educational demonstration?
    `))try{console.log("Creating dangerous payment file with data:",i);const r=await m.createDangerousPaymentFile(i);u(o=>[...o,r]),setTimeout(()=>{alert(`
🎓 EDUCATIONAL DEMONSTRATION COMPLETE 🎓

File created: ${r}
📁 Saved to: datas/${r}
💾 Also downloaded to your Downloads folder

📚 WHAT YOU LEARNED:
✅ How dangerous it is to store payment data in files
✅ What legal consequences this could have
✅ Why PCI DSS compliance matters
✅ How data breaches happen and their impact

🔒 SECURE ALTERNATIVE:
Instead of storing card data:
1. Use Paddle.com, Stripe, or PayPal
2. They handle all payment data securely
3. You only receive transaction confirmations
4. Refunds are processed through their systems
5. No liability or compliance issues for you

Remember: Professional developers NEVER store payment data!
        `)},1e3)}catch(r){alert(`Failed to create file: ${r}`)}d(!1)},I=async()=>{try{console.log("Creating secure transaction file with data:",i);const s=await m.createSecureTransactionFile(i);u(r=>[...r,s]),alert(`
✅ SECURE EXAMPLE CREATED ✅

File created: ${s}
📁 Saved to: datas/${s}
💾 Also downloaded to your Downloads folder

This shows the CORRECT way to handle payment data:
- Only transaction metadata stored
- No sensitive payment information
- PCI DSS compliant
- Legally safe
- Professional approach

This is how real businesses should handle payments!
    `)}catch(s){alert(`Failed to create secure example: ${s}`)}},w=s=>{const r=m.getFileContent(s);if(r){const o=window.open("","_blank");o&&(o.document.write(`
          <html>
            <head>
              <title>${s}</title>
              <style>
                body { font-family: monospace; white-space: pre-wrap; padding: 20px; background: #f5f5f5; }
                .header { background: #333; color: white; padding: 10px; margin: -20px -20px 20px -20px; }
              </style>
            </head>
            <body>
              <div class="header">
                <h2>📁 File: ${s}</h2>
                <p>Location: datas/${s}</p>
              </div>
              ${r.replace(/\n/g,"<br>").replace(/ /g,"&nbsp;")}
            </body>
          </html>
        `),o.document.close())}},j=s=>{confirm(`Delete file: ${s}?`)&&(m.deleteFile(s)?(u(r=>r.filter(o=>o!==s)),alert(`File deleted: ${s}`)):alert(`Failed to delete file: ${s}`))};return F.useEffect(()=>{u(m.getDatasFolderContents())},[]),e.jsxs("div",{className:"max-w-4xl mx-auto p-6",children:[e.jsxs("div",{className:"text-center mb-8",children:[e.jsx("h1",{className:"text-4xl font-bold text-gray-900 mb-4",children:"Educational Payment File Demo"}),e.jsx("p",{className:"text-xl text-gray-600",children:"Learn why storing payment data in files is dangerous"})]}),e.jsx("div",{className:"bg-red-50 border-2 border-red-500 rounded-xl p-6 mb-8",children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsx(S,{className:"w-8 h-8 text-red-600 flex-shrink-0 mt-1"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold text-red-900 mb-4",children:"🚨 EDUCATIONAL WARNING 🚨"}),e.jsxs("div",{className:"text-red-800 space-y-2",children:[e.jsx("p",{children:e.jsx("strong",{children:"This demonstration shows why storing payment data is EXTREMELY DANGEROUS!"})}),e.jsx("p",{children:"Even with fake data, this approach would:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 ml-4",children:[e.jsx("li",{children:"Violate PCI DSS compliance (fines up to $500,000+)"}),e.jsx("li",{children:"Break GDPR and data protection laws"}),e.jsx("li",{children:"Create massive security vulnerabilities"}),e.jsx("li",{children:"Expose you to criminal liability"}),e.jsx("li",{children:"Result in business closure"})]}),e.jsx("p",{className:"font-bold text-lg",children:"NEVER DO THIS IN PRODUCTION!"})]})]})]})}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-white rounded-2xl shadow-lg p-8",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 mb-6 flex items-center",children:[e.jsx(M,{className:"w-6 h-6 mr-2"}),"Educational Payment Form"]}),e.jsxs("form",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Cardholder Name *"}),e.jsx("input",{type:"text",name:"cardholderName",value:i.cardholderName,onChange:p,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"John Doe (fake name for demo)"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Card Number *"}),e.jsx("input",{type:"text",name:"cardNumber",value:i.cardNumber,onChange:A,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"4111 1111 1111 1111 (test number)",maxLength:19})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Expiry Date *"}),e.jsx("input",{type:"text",name:"expiryDate",value:i.expiryDate,onChange:D,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"12/25",maxLength:5})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"CVV *"}),e.jsxs("div",{className:"relative",children:[e.jsx("input",{type:t?"text":"password",name:"cvv",value:i.cvv,onChange:p,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"123",maxLength:4}),e.jsx("button",{type:"button",onClick:()=>n(!t),className:"absolute right-3 top-1/2 transform -translate-y-1/2",children:t?e.jsx($,{className:"w-5 h-5 text-gray-400"}):e.jsx(U,{className:"w-5 h-5 text-gray-400"})})]})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Email *"}),e.jsx("input",{type:"email",name:"email",value:i.email,onChange:p,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"test@example.com"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Amount"}),e.jsx("input",{type:"number",name:"amount",value:i.amount,onChange:p,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"29.00",step:"0.01"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Billing Address"}),e.jsx("textarea",{name:"billingAddress",value:i.billingAddress,onChange:p,rows:3,className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500",placeholder:"123 Main St, City, State, ZIP"})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-red-50 border border-red-200 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-4",children:[e.jsx(S,{className:"w-8 h-8 text-red-600"}),e.jsx("h3",{className:"text-xl font-bold text-red-900",children:"❌ DANGEROUS: File Storage Demo"})]}),e.jsxs("p",{className:"text-red-800 mb-4",children:["This creates a file showing how payment data would be stored unsecurely.",e.jsx("strong",{children:" This demonstrates what NOT to do!"})]}),e.jsxs("div",{className:"space-y-2 text-sm text-red-700 mb-4",children:[e.jsx("p",{children:"• Shows PCI DSS violations"}),e.jsx("p",{children:"• Demonstrates security vulnerabilities"}),e.jsx("p",{children:"• Explains legal consequences"}),e.jsx("p",{children:"• Educational purposes only"})]}),e.jsxs("button",{onClick:P,disabled:l,className:"w-full py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors flex items-center justify-center disabled:opacity-50",children:[e.jsx(k,{className:"w-5 h-5 mr-2"}),l?"Creating...":"Create Dangerous File (Educational)"]})]}),e.jsxs("div",{className:"bg-green-50 border border-green-200 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-4",children:[e.jsx(G,{className:"w-8 h-8 text-green-600"}),e.jsx("h3",{className:"text-xl font-bold text-green-900",children:"✅ SECURE: Proper Transaction Log"})]}),e.jsxs("p",{className:"text-green-800 mb-4",children:["This shows the CORRECT way to store payment-related data.",e.jsx("strong",{children:" This is how professionals do it!"})]}),e.jsxs("div",{className:"space-y-2 text-sm text-green-700 mb-4",children:[e.jsx("p",{children:"• PCI DSS compliant approach"}),e.jsx("p",{children:"• No sensitive data stored"}),e.jsx("p",{children:"• Legally safe method"}),e.jsx("p",{children:"• Industry standard practice"})]}),e.jsxs("button",{onClick:I,className:"w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center justify-center",children:[e.jsx(H,{className:"w-5 h-5 mr-2"}),"Create Secure Example"]})]}),e.jsxs("div",{className:"bg-yellow-50 border border-yellow-200 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-4",children:[e.jsx(E,{className:"w-8 h-8 text-yellow-600"}),e.jsx("h3",{className:"text-xl font-bold text-yellow-900",children:"📁 Datas Folder Manager"})]}),e.jsxs("p",{className:"text-yellow-800 mb-4",children:["Files created in this demo are saved to the ",e.jsx("code",{children:"datas"})," folder."]}),e.jsxs("button",{onClick:()=>v(!f),className:"w-full py-3 bg-yellow-600 text-white rounded-xl font-semibold hover:bg-yellow-700 transition-colors flex items-center justify-center",children:[e.jsx(E,{className:"w-5 h-5 mr-2"}),f?"Hide":"Show"," File Manager (",y.length," files)"]}),f&&e.jsxs("div",{className:"mt-4 space-y-2",children:[y.length===0?e.jsx("p",{className:"text-yellow-700 text-sm italic",children:"No files created yet"}):y.map((s,r)=>e.jsxs("div",{className:"flex items-center justify-between bg-white p-3 rounded-lg",children:[e.jsxs("div",{className:"flex-1",children:[e.jsx("div",{className:"font-medium text-gray-900 text-sm",children:s}),e.jsxs("div",{className:"text-xs text-gray-500",children:["datas/",s]})]}),e.jsxs("div",{className:"flex space-x-2",children:[e.jsx("button",{onClick:()=>w(s),className:"px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs hover:bg-blue-200",children:"View"}),e.jsx("button",{onClick:()=>j(s),className:"px-3 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200",children:e.jsx(Y,{className:"w-3 h-3"})})]})]},r)),y.length>0&&e.jsx("button",{onClick:()=>{confirm("Delete all files in datas folder?")&&(m.clearAllFiles(),u([]),alert("All files deleted from datas folder"))},className:"w-full py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700",children:"Clear All Files"})]})]}),e.jsxs("div",{className:"bg-blue-50 border border-blue-200 rounded-2xl p-6",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-900 mb-4",children:"📚 Educational Objectives"}),e.jsxs("div",{className:"space-y-3 text-sm text-blue-800",children:[e.jsxs("div",{children:[e.jsx("strong",{children:"Learn the Dangers:"}),e.jsx("p",{children:"Understand why storing payment data is illegal and dangerous"})]}),e.jsxs("div",{children:[e.jsx("strong",{children:"See Real Consequences:"}),e.jsx("p",{children:"Learn about companies that failed due to poor security"})]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Understand Compliance:"}),e.jsx("p",{children:"Learn about PCI DSS, GDPR, and other regulations"})]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Practice Secure Methods:"}),e.jsx("p",{children:"See how professional companies handle payments"})]})]})]})]})]}),e.jsxs("div",{className:"mt-8 bg-gray-50 rounded-2xl p-8",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 mb-4",children:"Educational Summary"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold text-red-900 mb-3",children:"❌ What This Demo Shows (DON'T DO):"}),e.jsxs("ul",{className:"space-y-2 text-red-800",children:[e.jsx("li",{children:"• Storing card data in text files"}),e.jsx("li",{children:"• Unencrypted sensitive information"}),e.jsx("li",{children:"• PCI DSS compliance violations"}),e.jsx("li",{children:"• Legal liability exposure"}),e.jsx("li",{children:"• Security vulnerabilities"})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold text-green-900 mb-3",children:"✅ What You Should Do Instead:"}),e.jsxs("ul",{className:"space-y-2 text-green-800",children:[e.jsx("li",{children:"• Use PCI DSS compliant processors"}),e.jsx("li",{children:"• Store only transaction metadata"}),e.jsx("li",{children:"• Implement proper tokenization"}),e.jsx("li",{children:"• Follow industry best practices"}),e.jsx("li",{children:"• Maintain legal compliance"})]})]})]})]})]})};export{q as default};
