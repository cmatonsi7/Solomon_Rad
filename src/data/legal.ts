/**
 * Privacy Policy and Terms of Use, supplied by the client as final documents (18 December 2026).
 * Text is verbatim. Edit here; the pages in src/pages/Legal.tsx only render it.
 */

export type LegalBlock =
  | { p: string }
  | { ul: string[] }
  | { ol: string[]; start?: number }
  | { h: string }
  | { defs: [string, string][] }
  | { contact: { email: string; web: string } };

export interface LegalDoc {
  title: string;
  owner: string;
  effective: string;
  updated: string;
  intro: string;
  sections: { h: string; blocks: LegalBlock[] }[];
  signoff: string[];
}

const LEGAL_EMAIL = 'info@solrad-int.com';
const LEGAL_WEB = 'www.solrad-int.com';

export const privacyPolicy: LegalDoc = {
  title: 'Privacy Policy',
  owner: 'Solomon Radclyffe',
  effective: '1 January 2026',
  updated: '18 December 2026',
  intro: 'How Solomon Radclyffe collects, uses, protects and shares personal information.',
  sections: [
    { h: '1. Introduction', blocks: [
      { p: 'Solomon Radclyffe ("the Company", "we", "our" or "us") is committed to protecting the privacy, confidentiality and security of personal information entrusted to us by our website visitors, clients, business partners, suppliers, employees and other stakeholders.' },
      { p: 'This Privacy Policy explains how we collect, receive, use, process, store, disclose and protect personal information in connection with our website, business operations, commercial engagements and related communications.' },
      { p: 'We recognize that privacy and information security are fundamental to maintaining trust, particularly within the security systems integration and technology sectors.' },
      { p: 'We are committed to handling personal information responsibly and in accordance with applicable data protection and privacy legislation, including, where applicable, the UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data.' },
      { p: 'By accessing our website or providing personal information to us, you acknowledge this Privacy Policy.' },
    ] },
    { h: '2. Scope of This Policy', blocks: [
      { p: 'This Privacy Policy applies to personal information collected through:' },
      { ul: [
        'Our official website and online enquiry channels.',
        'Business correspondence and email communications.',
        'Client, supplier and business partner engagements.',
        'Requests for quotations, proposals and consultations.',
        'Recruitment and employment applications.',
        'Marketing, networking and corporate events.',
        'Other legitimate business interactions with Solomon Radclyffe.',
      ] },
      { p: 'Where we provide security systems, surveillance, access control, cybersecurity or other technology solutions to clients, the processing of personal information through those deployed systems may be governed by separate contractual arrangements, customer instructions and applicable data protection requirements.' },
      { p: 'In such circumstances, the relevant client may determine the purposes and means of processing, while Solomon Radclyffe may act as a service provider or data processor, depending on the contractual arrangement.' },
    ] },
    { h: '3. Information We Collect', blocks: [
      { p: 'Depending on the nature of your interaction with us, we may collect the following categories of personal information:' },
      { h: '3.1 Personal Identification Information' },
      { ul: [
        'Full name.',
        'Job title and professional designation.',
        'Company or organization name.',
        'Business contact details.',
        'Email address and telephone number.',
        'Business correspondence and communication records.',
      ] },
      { h: '3.2 Business and Commercial Information' },
      { ul: [
        'Company details and business affiliations.',
        'Enquiry and quotation information.',
        'Project requirements and specifications.',
        'Purchase orders and contractual documentation.',
        'Supplier and business partner information.',
        'Transaction and commercial correspondence.',
      ] },
      { h: '3.3 Technical and Digital Information' },
      { p: 'When you access our website, certain technical information may be collected automatically, including:' },
      { ul: [
        'Internet Protocol (IP) address.',
        'Browser type and operating system.',
        'Device and network information.',
        'Website access dates and times.',
        'Pages visited and navigation activity.',
        'Website performance and diagnostic information.',
        'Cookie identifiers and similar technologies, where enabled.',
      ] },
      { h: '3.4 Recruitment Information' },
      { p: 'Where you submit an employment application, we may collect:' },
      { ul: [
        'Curriculum vitae and professional profiles.',
        'Educational qualifications and certifications.',
        'Employment history and references.',
        'Professional contact information.',
        'Other information reasonably required for recruitment and assessment.',
      ] },
      { p: 'We will only request information relevant to the applicable recruitment process and legitimate business requirements.' },
    ] },
    { h: '4. How We Collect Information', blocks: [
      { p: 'We may collect personal information directly from individuals or through legitimate business interactions, including:' },
      { ul: [
        'Information voluntarily submitted through website forms.',
        'Emails, telephone calls and written correspondence.',
        'Business meetings and professional engagements.',
        'Supplier, client and partner registration processes.',
        'Recruitment applications.',
        'Publicly available professional or corporate sources, where legally permitted.',
        'Website technologies, including cookies and analytics tools, where implemented.',
      ] },
      { p: 'We endeavor to ensure that information collected is relevant and proportionate to the purpose for which it is required.' },
    ] },
    { h: '5. How We Use Personal Information', blocks: [
      { p: 'Solomon Radclyffe may process personal information for the following purposes:' },
      { ol: [
        'Responding to enquiries, requests and communications.',
        'Preparing quotations, proposals and commercial offers.',
        'Establishing and maintaining business relationships.',
        'Delivering agreed products, services and technical solutions.',
        'Managing supplier, client and partner relationships.',
        'Administering contracts and commercial transactions.',
        'Managing recruitment and employment-related processes.',
        'Maintaining website functionality, performance and security.',
        'Preventing fraud, unauthorized access and other security threats.',
        'Meeting applicable legal, regulatory and contractual obligations.',
        'Communicating relevant corporate announcements, products and services, where legally permitted.',
        "Protecting the Company's legitimate business interests and legal rights, where permitted by applicable law.",
      ] },
      { p: 'Personal information will not knowingly be used for purposes incompatible with the reason for which it was collected, unless otherwise permitted by applicable law.' },
    ] },
    { h: '6. Legal Basis for Processing', blocks: [
      { p: 'Where applicable, Solomon Radclyffe processes personal information in accordance with the lawful grounds established by relevant data protection legislation.' },
      { p: 'These may include:' },
      { ul: [
        'Consent provided by the individual.',
        'Processing necessary to enter into or perform a contract.',
        'Compliance with applicable legal obligations.',
        'Protection of vital interests.',
        'Other lawful grounds expressly recognized by applicable legislation.',
      ] },
      { p: 'Where consent is required, it will be obtained through an appropriate method. Individuals may withdraw consent where processing is based on consent, subject to applicable legal and contractual requirements.' },
    ] },
    { h: '7. Disclosure and Sharing of Information', blocks: [
      { p: 'Solomon Radclyffe does not sell personal information to third parties.' },
      { p: 'However, we may share relevant information where necessary and lawful with:' },
      { ul: [
        'Authorised employees and representatives.',
        'Technology providers and IT service providers.',
        'Hosting, cloud storage and website service providers.',
        'Professional advisers, auditors and legal representatives.',
        'Approved suppliers, contractors and business partners.',
        'Clients and project stakeholders, where necessary for service delivery.',
        'Regulatory authorities, government institutions or law enforcement agencies where legally required.',
        'Other parties where disclosure is authorised by the individual or otherwise permitted by applicable law.',
      ] },
      { p: 'Where third parties process personal information on our behalf, we will seek to ensure that appropriate confidentiality, security and contractual safeguards are in place.' },
    ] },
    { h: '8. Data Protection and Information Security', blocks: [
      { p: 'As a company operating within the security and technology sector, we recognize the importance of protecting information against unauthorized access, disclosure, alteration, loss or destruction.' },
      { p: 'Subject to the nature of the information and the risks involved, Solomon Radclyffe will implement appropriate organizational, administrative and technical safeguards.' },
      { p: 'These may include:' },
      { ul: [
        'Access controls and authorization procedures.',
        'Password protection and authentication measures.',
        'Encryption and secure communication methods, where appropriate.',
        'Network and endpoint security measures.',
        'Data backup and recovery procedures.',
        'Confidentiality obligations for authorised personnel.',
        'Security monitoring and incident management procedures.',
        'Appropriate controls over third-party service providers.',
      ] },
      { p: 'We continuously seek to strengthen our information protection practices in line with applicable requirements and evolving cybersecurity risks.' },
      { p: 'However, no electronic transmission, storage environment or information system can be guaranteed to be completely secure.' },
    ] },
    { h: '9. Security Systems, Surveillance and Biometric Information', blocks: [
      { p: 'Given the nature of our business, certain projects and services may involve technologies capable of collecting or processing personal information.' },
      { p: 'These technologies may include:' },
      { ul: [
        'Closed-Circuit Television (CCTV) and video surveillance.',
        'Facial recognition and video analytics.',
        'Access control and identity verification systems.',
        'Automatic Number Plate Recognition (ANPR).',
        'Intrusion detection and perimeter monitoring.',
        'Vehicle screening and inspection systems.',
        'Other integrated security and monitoring technologies.',
      ] },
      { p: 'The collection and processing of personal information through these systems must be subject to the applicable legal requirements, appropriate authorizations and the instructions of the relevant system operator or client.' },
      { p: 'Where biometric information, identifiable video footage or other sensitive personal information is involved, additional safeguards and legal requirements may apply.' },
      { p: "Unless expressly agreed otherwise in writing, Solomon Radclyffe does not assume responsibility for determining the lawful purposes, retention periods or authorizations governing a client's independent operation of its deployed security systems." },
      { p: 'Clients remain responsible for establishing appropriate privacy notices, access permissions, retention policies and legal grounds for processing where they act as the relevant data controller.' },
    ] },
    { h: '10. Cookies and Website Technologies', blocks: [
      { p: 'Our website may use cookies and similar technologies to improve user experience, support website functionality, analyze website performance and enhance security.' },
      { p: "Cookies are small data files stored on a user's device when visiting a website." },
      { p: 'Depending on the technologies implemented, cookies may include:' },
      { defs: [
        ['Essential Cookies', 'Required for basic website functionality and security.'],
        ['Performance and Analytics Cookies', 'Used to understand website traffic, visitor behavior and performance.'],
        ['Functional Cookies', 'Used to remember certain website preferences and settings.'],
        ['Marketing Cookies', 'Used to support relevant marketing and advertising activities, where implemented and legally permitted.'],
      ] },
      { p: 'Users may manage or disable cookies through their browser settings or any cookie management facility made available on our website.' },
      { p: 'Disabling certain cookies may affect website functionality.' },
    ] },
    { h: '11. International Data Transfers', blocks: [
      { p: 'As Solomon Radclyffe may engage with international clients, suppliers, manufacturers and technology partners, personal information may, where necessary and legally permitted, be processed or transferred across national borders.' },
      { p: 'Where international transfers occur, we will seek to ensure that the applicable legal requirements and appropriate safeguards are satisfied.' },
      { p: 'These may include contractual protections, recognized data protection mechanisms, consent where required or other safeguards permitted by applicable law.' },
    ] },
    { h: '12. Data Retention', blocks: [
      { p: 'Solomon Radclyffe retains personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, subject to applicable legal, regulatory, contractual and operational requirements.' },
      { p: 'Retention periods may vary depending on the nature of the information and the relevant business relationship.' },
      { p: 'Information may be retained for:' },
      { ul: [
        'Contract administration and business records.',
        'Financial and accounting obligations.',
        'Legal and regulatory compliance.',
        'Dispute resolution and enforcement of contractual rights.',
        'Security investigations and incident management.',
        'Legitimate archival requirements.',
      ] },
      { p: 'When information is no longer required, we will take appropriate steps to securely delete, destroy or anonymize it, subject to any legal obligation to retain it.' },
    ] },
    { h: '13. Your Privacy Rights', blocks: [
      { p: 'Subject to applicable law and any relevant exemptions, individuals may have the right to:' },
      { ul: [
        'Request information about the personal data we hold about them.',
        'Request access to their personal information.',
        'Request correction of inaccurate or incomplete information.',
        'Request deletion of personal information where legally applicable.',
        'Request restriction or cessation of certain processing activities.',
        'Withdraw consent where processing is based on consent.',
        'Object to certain processing activities where such rights are recognized.',
        'Request information about relevant disclosures and international transfers.',
        'Exercise any additional rights provided under applicable data protection legislation.',
      ] },
      { p: 'Requests relating to personal information may be submitted using the contact details provided in this policy.' },
      { p: 'We may request reasonable verification of identity before processing a privacy-related request.' },
      { p: 'Certain requests may be subject to legal, contractual or regulatory limitations.' },
    ] },
    { h: '14. Third-Party Websites and Services', blocks: [
      { p: 'Our website may contain links to external websites, manufacturers, technology partners and other third-party platforms.' },
      { p: 'These websites operate independently and may have their own privacy policies and data protection practices.' },
      { p: 'Solomon Radclyffe does not control the privacy practices of external websites and encourages users to review their respective privacy notices before providing personal information.' },
    ] },
    { h: "15. Children's Privacy", blocks: [
      { p: 'Our website and business services are primarily intended for professional, corporate and commercial audiences.' },
      { p: 'We do not knowingly collect personal information from children through our website unless there is a lawful and clearly defined purpose and the required authorization has been obtained.' },
      { p: 'If we become aware that personal information has been collected from a child without the necessary authorization, we will take appropriate steps in accordance with applicable law.' },
    ] },
    { h: '16. Data Breaches and Security Incidents', blocks: [
      { p: 'Solomon Radclyffe will take appropriate steps to investigate and respond to suspected or confirmed incidents involving unauthorized access, disclosure, loss, alteration or destruction of personal information.' },
      { p: 'Where required by applicable legislation, relevant authorities and affected individuals will be notified in accordance with the applicable legal requirements.' },
      { p: 'We will also take reasonable steps to contain incidents, mitigate potential harm and strengthen relevant security measures.' },
    ] },
    { h: '17. Changes to This Privacy Policy', blocks: [
      { p: 'Solomon Radclyffe reserves the right to review and update this Privacy Policy periodically to reflect changes in our business activities, technologies, operational practices or applicable legislation.' },
      { p: 'Updated versions will be published on our website, together with the revised effective or updated date.' },
      { p: 'Users are encouraged to review this policy periodically.' },
    ] },
    { h: '18. Contact and Privacy Enquiries', blocks: [
      { p: 'For questions, requests or concerns relating to this Privacy Policy or the processing of personal information by Solomon Radclyffe, please contact us through the following official channel:' },
      { contact: { email: LEGAL_EMAIL, web: LEGAL_WEB } },
      { p: 'Please use the subject line "Privacy and Data Protection Enquiry" when submitting a privacy-related request.' },
      { p: 'We will review and respond to legitimate enquiries in accordance with applicable legal requirements.' },
    ] },
    { h: '19. Commitment to Privacy and Confidentiality', blocks: [
      { p: 'At Solomon Radclyffe, we recognize that trust is built through accountability, professionalism and responsible information management.' },
      { p: 'We remain committed to protecting the confidentiality, integrity and security of information entrusted to us and to conducting our business in a manner that respects the privacy rights of individuals and the expectations of our clients and partners.' },
    ] },
  ],
  signoff: ['Solomon Radclyffe', 'Security. Technology. Confidence.'],
};

export const termsOfUse: LegalDoc = {
  title: 'Terms of Use',
  owner: 'Solomon Radclyffe Intelligent Solutions',
  effective: '1 January 2026',
  updated: '18 December 2026',
  intro: 'The terms that govern access to and use of this website.',
  sections: [
    { h: '1. Introduction', blocks: [
      { p: 'Welcome to the official website of Solomon Radclyffe ("Solomon Radclyffe", "the Company", "we", "our" or "us").' },
      { p: 'These Terms of Use govern access to and use of our website, including all information, materials, content and resources made available through it.' },
      { p: 'By accessing or using this website, you acknowledge that you have read, understood and agreed to be bound by these Terms of Use. If you do not agree with any part of these terms, you should discontinue use of the website.' },
      { p: 'Solomon Radclyffe reserves the right to amend these Terms of Use periodically, with updates becoming effective upon publication on this website.' },
    ] },
    { h: '2. About Solomon Radclyffe', blocks: [
      { p: 'Solomon Radclyffe is a security and technology solutions provider offering integrated solutions across security systems, surveillance technologies, networking infrastructure, cybersecurity and associated technical services.' },
      { p: 'Our website is intended to provide general information about our organization, capabilities, products, services and business activities.' },
      { p: 'Information published on this website does not, by itself, constitute a binding commercial offer, contractual commitment, technical specification or guarantee of service delivery.' },
    ] },
    { h: '3. Permitted Use of the Website', blocks: [
      { p: 'Users may access and use this website for lawful purposes, including:' },
      { ul: [
        'Learning about Solomon Radclyffe and its corporate capabilities.',
        'Reviewing our products, services and technical solutions.',
        'Making legitimate business enquiries.',
        'Requesting quotations, consultations or further information.',
        'Exploring potential partnerships and commercial opportunities.',
      ] },
      { p: 'Users agree not to:' },
      { ul: [
        'Use this website for unlawful, fraudulent or unauthorized purposes.',
        'Attempt to gain unauthorized access to our website, servers, networks or associated systems.',
        'Introduce malicious software, viruses, harmful code or other disruptive technologies.',
        "Interfere with the website's functionality, availability or security.",
        'Copy, reproduce, distribute or commercially exploit website content without prior written permission.',
        'Misrepresent their identity or affiliation when communicating with the Company.',
        'Use automated tools to extract, scrape or harvest information without our written authorization.',
      ] },
      { p: 'We reserve the right to restrict or terminate access where misuse, suspicious activity or a breach of these terms is identified.' },
    ] },
    { h: '4. Intellectual Property Rights', blocks: [
      { p: 'Unless otherwise stated, all content published on this website is the property of Solomon Radclyffe or its authorised licensors.' },
      { p: 'This includes, but is not limited to:' },
      { ul: [
        'Corporate identity, trademarks and logos.',
        'Company profiles and corporate documentation.',
        'Text, graphics, photographs and visual content.',
        'Technical descriptions and solution presentations.',
        'Designs, diagrams and proprietary materials.',
        'Website structure, layout and presentation.',
      ] },
      { p: 'No content may be copied, modified, reproduced, republished, distributed or commercially exploited without prior written consent from Solomon Radclyffe, except where permitted by applicable law.' },
      { p: "Nothing contained on this website grants any user a license or ownership right over the Company's intellectual property." },
      { p: 'Third-party trademarks, product names and logos remain the property of their respective owners.' },
    ] },
    { h: '5. Accuracy of Information', blocks: [
      { p: 'Solomon Radclyffe endeavors to ensure that information published on this website is accurate, relevant and up to date.' },
      { p: 'However, products, technologies, technical specifications, service offerings and commercial arrangements may change without prior notice.' },
      { p: 'Information presented on the website is provided for general informational purposes and should not be treated as a substitute for a formal technical assessment, professional consultation, quotation or contractual agreement.' },
      { p: 'The Company does not warrant that all website information will be continuously accurate, complete or available without interruption.' },
    ] },
    { h: '6. Products and Services', blocks: [
      { p: 'Any products, equipment, technologies or services referenced on this website are subject to availability, technical suitability, regulatory requirements and applicable commercial terms.' },
      { p: 'Actual project scope, system configuration, equipment specifications, warranties, implementation timelines and service obligations shall be determined through separate written proposals, quotations, purchase orders or signed agreements.' },
      { p: "Where Solomon Radclyffe acts as an authorised reseller, distributor, integrator or service provider for third-party products, the applicable manufacturer's terms, warranties and licensing conditions may also apply." },
      { p: 'Nothing on this website shall be interpreted as creating an agency, distributorship, exclusivity or partnership arrangement unless expressly confirmed in writing by the relevant parties.' },
    ] },
    { h: '7. Confidentiality and Security', blocks: [
      { p: 'Solomon Radclyffe recognizes the importance of protecting confidential business information, technical documentation and sensitive communications.' },
      { p: 'Users are advised not to submit classified information, security-sensitive infrastructure details, passwords, access credentials, confidential government information or other highly sensitive material through general website contact forms or unsecured communication channels.' },
      { p: 'Any confidential information intended for the Company should be transmitted through an appropriately agreed and secure communication channel.' },
      { p: 'The Company will take reasonable measures to safeguard information received through its website, in accordance with applicable legal and regulatory requirements.' },
    ] },
    { h: '8. Cybersecurity and Responsible Disclosure', blocks: [
      { p: 'Unauthorized attempts to access, compromise, disrupt or exploit the website or any associated digital infrastructure are strictly prohibited.' },
      { p: 'Individuals who identify a potential security vulnerability affecting this website are encouraged to report it responsibly through:' },
      { contact: { email: LEGAL_EMAIL, web: '' } },
      { p: 'Reports should include sufficient information to enable the Company to investigate the concern. Individuals must not exploit vulnerabilities, access third-party information, disrupt services or disclose sensitive technical details publicly before the matter has been appropriately addressed.' },
    ] },
    { h: '9. Third-Party Websites and External Links', blocks: [
      { p: 'This website may contain links to third-party websites, manufacturers, suppliers, technology partners or other external resources.' },
      { p: 'These links are provided for convenience and informational purposes.' },
      { p: 'Solomon Radclyffe does not necessarily endorse, control or accept responsibility for the content, availability, security, privacy practices or business activities of third-party websites.' },
      { p: 'Users accessing external websites do so at their own discretion and are encouraged to review the applicable terms and privacy policies.' },
    ] },
    { h: '10. Limitation of Liability', blocks: [
      { p: 'To the fullest extent permitted by applicable law, Solomon Radclyffe shall not be liable for any indirect, incidental, special or consequential loss or damage arising from:' },
      { ul: [
        'The use of, or inability to access, this website.',
        'Reliance on information published on the website.',
        'Website interruptions, technical failures or system unavailability.',
        'Malware cyberattacks or other harmful digital activity originating from external sources.',
        'The content, products or services of third-party websites.',
      ] },
      { p: 'Nothing in these Terms of Use shall exclude or limit liability where such exclusion or limitation is prohibited by applicable law.' },
    ] },
    { h: '11. Indemnification', blocks: [
      { p: 'To the extent permitted by applicable law, users agree to indemnify and hold Solomon Radclyffe, its directors, officers, employees and authorised representatives harmless against claims, liabilities, losses, damages and reasonable expenses arising from their unlawful use of the website, violation of these Terms of Use or infringement of third-party rights.' },
    ] },
    { h: '12. Privacy and Personal Information', blocks: [
      { p: 'The collection and processing of personal information through this website are governed by our Privacy Policy.' },
      { p: 'By using the website, you acknowledge that personal information may be processed in accordance with the applicable privacy and data protection requirements.' },
      { p: 'Users are encouraged to review our Privacy Policy to understand how their information is collected, used, stored and protected.' },
    ] },
    { h: '13. Website Availability and Modifications', blocks: [
      { p: 'Solomon Radclyffe reserves the right to modify, suspend, discontinue or restrict access to any part of this website without prior notice where reasonably necessary.' },
      { p: 'We do not guarantee uninterrupted availability or error-free operation of the website.' },
    ] },
    { h: '14. Governing Law and Jurisdiction', blocks: [
      { p: "These Terms of Use shall be governed by and interpreted in accordance with the applicable laws of the United Arab Emirates, subject to the Company's place of incorporation, applicable free zone or licensing jurisdiction and any mandatory legal requirements." },
      { p: 'Any disputes arising from the use of this website shall be subject to the jurisdiction of the competent courts of the relevant Emirate, unless otherwise required by applicable law or agreed in a separate written contract.' },
    ] },
    { h: '15. Contact Information', blocks: [
      { p: 'For enquiries, clarification or matters relating to these Terms of Use, please contact:' },
      { contact: { email: LEGAL_EMAIL, web: LEGAL_WEB } },
    ] },
  ],
  signoff: ['Connecting Technology. Delivering Confidence.'],
};
