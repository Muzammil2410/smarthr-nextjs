import { MainWrapper } from "@/components/layout/main-wrapper";

export default function PayslipPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Payslip</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									HR
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Payslip</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
          							<a href="#" className="flex items-center btn btn-dark"><i className="me-2 ti ti-download"></i>Download</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
                          <div>
                              <div className="row">
                                  <div className="col-sm-12">
                                      <div className="card">
                                          <div className="card-body">
                                              <div className="mb-3 justify-between items-center border-b row">
                                                  <div className="col-md-6">
          											<div className="mb-3">
          												<div className="mb-2">
          													<img src="/assets/img/logo.svg" className="img-fluid" alt="logo" />
          												</div>
          												<p>3099 Kennedy Court Framingham, MA 01702</p>
          											</div>
                                                  </div>
                                                  <div className="col-md-6">
                                                      <div className="mb-3 text-right">
                                                          <h5 className="mb-1 text-gray">Payslip No <span className="text-primary"> #PS4283</span></h5>
                                                          <p className="font-medium">Salary Month : <span className="text-gray-900">October 2024</span> </p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="mb-3 border-b items-center row">
                                                  <div className="col-md-5">
          											<div className="mb-3">
          												<p className="mb-2 font-semibold text-gray-900">From</p>
          												<div>
          													<h4 className="mb-1">XYZ Technologies</h4>
          													<p className="mb-1">2077 Chicago Avenue Orosi, CA 93647</p>
          													<p className="mb-1">Email : <span className="text-gray-900">xyztech@example.com</span></p>
          													<p>Phone : <span className="text-gray-900">+1 987 654 3210</span></p>
          												</div>
          											</div>
                                                  </div>
                                                  <div className="col-md-5">
          											<div className="mb-3">
          												<p className="mb-2 font-semibold text-gray-900">To</p>
          												<div>
          													<h4 className="mb-1">Anthony Lewis</h4>
          													<p className="mb-1">Web Designer</p>
          													<p className="mb-1">Email : <span className="text-gray-900">anthony@example.com</span></p>
          													<p>Phone : <span className="text-gray-900">+1 458 268 4738</span></p>
          												</div>
          											</div>
                                                  </div>
                                              </div>
          									<div>
          										<h5 className="text-center mb-4">Payslip for the moth of October 2024</h5>
          										<div className="row">
          											<div className="col-md-6">
          												<div className="mb-3 list-group">
          													<div className="p-3 bg-gray-100 list-group-item border-bottom-0">
          														<h6>Earnings</h6>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">Basic Salary</p>
          															<h6 className="font-medium">$3000</h6>
          														</div>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">House Rent Allowance (H.R.A.)</p>
          															<h6 className="font-medium">$1000</h6>
          														</div>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">Conveyance</p>
          															<h6 className="font-medium">$200</h6>
          														</div>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">Other Allowance</p>
          															<h6 className="font-medium">$100</h6>
          														</div>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">Total Earnings</p>
          															<h6 className="font-medium">$4300</h6>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="mb-3 list-group">
          													<div className="p-3 bg-gray-100 list-group-item border-bottom-0">
          														<h6>Deductions</h6>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">Tax Deducted at Source (T.D.S.)</p>
          															<h6 className="font-medium">$200</h6>
          														</div>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">Provident Fund</p>
          															<h6 className="font-medium">$300</h6>
          														</div>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">ESI</p>
          															<h6 className="font-medium">$150</h6>
          														</div>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">Loan</p>
          															<h6 className="font-medium">$50</h6>
          														</div>
          													</div>
          													<div className="list-group-item">
          														<div className="flex items-center justify-between">
          															<p className="mb-0">Total Earnings</p>
          															<h6 className="font-medium">$700</h6>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div>
          											<p>Net Salary : <span className="font-medium text-gray-9"> $3600(Three thousand six hundred only)</span></p>
          										</div>
          									</div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
          				
          		    </div>
          
          			
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed & Developed By <a href="#" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
