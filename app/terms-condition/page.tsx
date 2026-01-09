import { MainWrapper } from "@/components/layout/main-wrapper";

export default function TermsConditionPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Terms & Conditions</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Pages
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Terms & Conditions</li>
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
                              <div className="pb-1 card-body">
                                  <div className="mb-3">
                                      <p>
                                          Welcome to the Smart HR Admin platform. These terms and conditions outline the rules and regulations for using our HR administrative services. By accessing or using this platform, you agree to comply with these terms. Please read them carefully.
                                      </p>
                                  </div>
                                  <div className="mb-3">
                                      <h5 className="mb-2">Acceptance of Terms</h5>
                                      <p className="mb-2">By using the HR Admin platform, you agree to be bound by these Terms and Conditions and any additional guidelines, restrictions, or rules that may apply to specific sections or services. If you do not agree, please do not use
                                          this platform.</p>
                                  </div>
                                  <div>
                                      <h5 className="mb-2">User Responsibilities</h5>
                                      <p className="mb-2">As an authorized user of the HR Admin platform, you agree to:</p>
                                      <ul className="mb-3 list-styled">
                                          <li className="mb-2 items-baseline flex">
                                              <i className="me-1 text-xs ti ti-point-filled"></i> Ensure the confidentiality of your login credentials.
                                          </li>
                                          <li className="mb-2 items-baseline flex">
                                              <i className="me-1 text-xs ti ti-point-filled"></i> Use the platform solely for lawful HR administrative purposes.
                                          </li>
                                          <li className="mb-2 items-baseline flex">
                                              <i className="me-1 text-xs ti ti-point-filled"></i> Not share or disclose sensitive employee information unless authorized.
                                          </li>
                                          <li className="items-baseline flex">
                                              <i className="me-1 text-xs ti ti-point-filled"></i> Report any security breaches or suspicious activity immediately.
                                          </li>
                                      </ul>
                                  </div>
                                  <div className="mb-3">
                                      <h5 className="mb-2">Platform Usage</h5>
                                      <p className="mb-2">The HR Admin platform allows you to manage employee data, review reports, process payroll, and perform other HR functions. You are responsible for ensuring the accuracy and legality of all information entered into the system.
                                      </p>
                                  </div>
                                  <div>
                                      <h5 className="mb-2">Restrictions</h5>
                                      <p className="mb-2">
                                          You agree not to:
                                      </p>
                                      <ul className="mb-3 list-styled">
                                          <li className="mb-2 items-baseline flex">
                                              <i className="me-1 text-xs ti ti-point-filled"></i> Access the platform for any unlawful purposes.
                                          </li>
                                          <li className="mb-2 items-baseline flex">
                                              <i className="me-1 text-xs ti ti-point-filled"></i> Use the platform to harass, defraud, or harm any individual or company.
                                          </li>
                                          <li className="mb-2 items-baseline flex">
                                              <i className="me-1 text-xs ti ti-point-filled"></i> Reverse engineer, decompile, or attempt to extract the source code of the platform.
                                          </li>
                                          <li className="items-baseline flex">
                                              <i className="me-1 text-xs ti ti-point-filled"></i> Interfere with the platform’s functionality or introduce malicious software.
                                          </li>
                                      </ul>
                                  </div>
                                  <div className="mb-3">
                                      <h5 className="mb-2">Intellectual Property</h5>
                                      <p className="mb-2">
                                          All content, software, and intellectual property associated with the platform are owned by SmartHR. You may not reproduce, distribute, or create derivative works from any materials on the platform without prior written consent.
                                      </p>
                                  </div>
                                  <div className="mb-3">
                                      <h5 className="mb-2">Termination</h5>
                                      <p className="mb-2">
                                          We reserve the right to suspend or terminate your access to the platform at any time, without notice, if you violate these terms or engage in any unauthorized activity.
                                      </p>
                                  </div>
                                  <div className="mb-3">
                                      <h5 className="mb-2">Disclaimer of Warranties</h5>
                                      <p>
                                          The HR Admin platform is provided on an "as is" and "as available" basis. We do not guarantee that the platform will be error-free, uninterrupted, or free of security vulnerabilities. We disclaim all warranties, express or implied, including but not limited
                                          to the implied warranties of merchantability, fitness for a particular purpose, and non-infringement.
                                      </p>
                                  </div>
                                  <div className="mb-3">
                                      <h5 className="mb-2">Limitation of Liability</h5>
                                      <p>
                                          In no event shall SmartHR be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use the platform, even if we have been advised of the possibility of such damages.
                                      </p>
                                  </div>
                                  <div className="mb-3">
                                      <h5 className="mb-2">Modifications to Terms</h5>
                                      <p>
                                          We may modify these Terms and Conditions at any time by updating this page. Continued use of the platform following any changes constitutes acceptance of the revised terms.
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
