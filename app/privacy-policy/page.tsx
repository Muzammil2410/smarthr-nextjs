import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PrivacyPolicyPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Privacy Policy</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Pages
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Privacy Policy</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="ms-2 head-icons">
          						<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          							<i className="ti ti-chevrons-up"></i>
          						</a>
          					</div>
          				</div>
          				
          
          				<div className="card">
          					<div className="card-body">
          						<div className="mb-3">
          							<p>At SmratHR, we value your privacy and are committed to protecting your personal data. 
          								This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
          								when you access our HR admin platform. Please read this policy carefully.
          							</p>
          						</div>
          						<div>
          							<h5 className="mb-2">Information We Collect</h5>
          							<p className="mb-2">We may collect the following types of personal information:</p>
          							<ul className="mb-3 list-styled">
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									<span className="me-1 font-medium text-gray-9">Employee Data :</span>Name, contact information, 
          									job title, department, payroll details, and other employment-related data.
          								</li>
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									<span className="me-1 font-medium text-gray-9">Login Information :</span>Username, password, IP address, and other access credentials.
          								</li>
          								<li className="items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									<span className="me-1 font-medium text-gray-9">Usage Data : </span>Details about how the platform is used, including logs of actions taken within the HR admin module
          								</li>
          							</ul>
          						</div>
          						<div>
          							<h5 className="mb-2">How We Use Your Information</h5>
          							<p className="mb-2">We may use the information we collect to:</p>
          							<ul className="mb-3 list-styled">
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									Manage employee records and HR functions.
          								</li>
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									Process payroll and benefits administration.
          								</li>
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									Ensure the security and integrity of the platform.
          								</li>
          								<li className="items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									Generate reports and analytics to improve our services.
          								</li>
          							</ul>
          						</div>
          						<div>
          							<h5 className="mb-2">Sharing Your Information</h5>
          							<p className="mb-2">We will not sell or share your personal information with third parties except:</p>
          							<ul className="mb-3 list-styled">
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									To authorized service providers who assist in our HR processes.
          								</li>
          								<li className="items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									If required by law, such as in response to a court order or legal obligation.
          								</li>
          							</ul>
          						</div>
          						<div className="mb-3">
          							<h5 className="mb-2">Data Security</h5>
          							<p className="mb-2">We implement appropriate technical and organizational measures to protect 
          								your personal data from unauthorized access, alteration, or disclosure. However, 
          								no method of transmission over 
          								the internet is 100% secure, and we cannot guarantee absolute security.
          							</p>						
          						</div>
          						<div className="mb-3">
          							<h5 className="mb-2">Data Retention</h5>
          							<p className="mb-2">
          								We will retain your personal information for as long as necessary 
          								to fulfill the purposes outlined in this policy, or as required by law.
          							</p>						
          						</div>
          						<div>
          							<h5 className="mb-2">Your Rights</h5>
          							<p className="mb-2">You may have the following rights concerning your personal data:</p>
          							<ul className="mb-3 list-styled">
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									Access to your data.
          								</li>
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									Correction of inaccurate information.
          								</li>
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									Deletion of data where appropriate.
          								</li>
          								<li className="mb-2 items-baseline flex">
          									<i className="me-1 text-xs ti ti-point-filled"></i>
          									Restriction of processing under certain circumstances.
          								</li>
          							</ul>
          						</div>
          						<div>
          							<h5 className="mb-2">Changes to This Policy</h5>
          							<p>
          								We may update this policy from time to time. The latest version will always be available on the platform. 
          								Continued use of the HR admin platform signifies your acceptance of any updates.
          							</p>						
          						</div>
          					</div>
          				</div>
          
          			</div>
          
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
