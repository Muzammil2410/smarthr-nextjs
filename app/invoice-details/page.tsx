import { MainWrapper } from "@/components/layout/main-wrapper";

export default function InvoiceDetailsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Invoices</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Invoices</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
          							<a href="#" className="flex items-center btn btn-dark"><i className="me-2 ti ti-download"></i>Download</a>
          						</div>
          					</div>
          				</div>
          				
          
          				
                          <div>
                              <div className="row">
                                  <div className="mx-auto col-sm-10">
          							 <a href="/invoices" className="mb-3 text-xs font-medium flex items-center inline-flex back-icon">
          								<span className="me-2 flex justify-center items-center rounded-full">
          									<i className="ti ti-arrow-left"></i>
          								</span>
          								Back to List
                                  	</a>
                                      <div className="card">
                                          <div className="card-body">
                                              <div className="mb-3 justify-between items-center border-b row">
                                                  <div className="col-md-6">
                                                      <div className="mb-2">
                                                          <img src="/assets/img/logo.svg" className="img-fluid" alt="logo" />
                                                      </div>
                                                      <p>3099 Kennedy Court Framingham, MA 01702</p>
                                                  </div>
                                                  <div className="col-md-6">
                                                      <div className="mb-3 text-right">
                                                          <h5 className="mb-1 text-gray">Invoice No <span className="text-primary">#INV0001</span></h5>
                                                          <p className="mb-1 font-medium">Created Date : <span className="text-gray-900">Sep 24, 2023</span> </p>
                                                          <p className="font-medium">Due Date : <span className="text-gray-900">Sep 30, 2023</span> </p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="mb-3 border-b row">
                                                  <div className="col-md-5">
                                                      <p className="mb-2 font-semibold text-gray-900">From</p>
                                                      <div>
                                                          <h4 className="mb-1">Thomas Lawler</h4>
                                                          <p className="mb-1">2077 Chicago Avenue Orosi, CA 93647</p>
                                                          <p className="mb-1">Email : <span className="text-gray-900">Tarala2445@example.com</span></p>
                                                          <p>Phone : <span className="text-gray-900">+1 987 654 3210</span></p>
                                                      </div>
                                                  </div>
                                                  <div className="col-md-5">
                                                      <p className="mb-2 font-semibold text-gray-900">To</p>
                                                      <div>
                                                          <h4 className="mb-1">Sara Inc,.</h4>
                                                          <p className="mb-1">3103 Trainer Avenue Peoria, IL 61602</p>
                                                          <p className="mb-1">Email : <span className="text-gray-900">Sara_inc34@example.com</span></p>
                                                          <p>Phone : <span className="text-gray-900">+1 987 471 6589</span></p>
                                                      </div>
                                                  </div>
                                                  <div className="col-md-2">
                                                      <div className="mb-3">
                                                          <p className="mb-2 font-medium text-title">Payment Status </p>
                                                          <span className="mb-3 items-center badge badge-danger"><i className="ti ti-point-filled"></i>Due in 10 Days</span>
                                                          <div>
                                                              <img src="/assets/img/qr.svg" className="img-fluid" alt="QR" />
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div>
                                                  <p className="font-medium">Invoice For : <span className="font-medium text-gray-900">Design & development of Website</span></p>
                                                  <div className="mb-3 table-responsive">
                                                      <table className="table">
                                                          <thead className="thead-light">
          													<tr>
          														<th>Job Description</th>
          														<th className="text-right">Qty</th>
          														<th className="text-right">Cost</th>
          														<th className="text-right">Discount</th>
          														<th className="text-right">Total</th>
          													</tr>
                                                          </thead>
                                                          <tbody>
                                                              <tr>
                                                                  <td><h6>UX Strategy</h6></td>
                                                                  <td className="font-medium text-right text-gray-9">1</td>
                                                                  <td className="font-medium text-right text-gray-9">$500</td>
                                                                  <td className="font-medium text-right text-gray-9">$100</td>
                                                                  <td className="font-medium text-right text-gray-9">$500</td>
                                                              </tr>
                                                              <tr>
                                                                  <td><h6>Design System</h6></td>
                                                                  <td className="font-medium text-right text-gray-9">1</td>
                                                                  <td className="font-medium text-right text-gray-9">$5000</td>
                                                                  <td className="font-medium text-right text-gray-9">$100</td>
                                                                  <td className="font-medium text-right text-gray-9">$5000</td>
                                                              </tr>
                                                              <tr>
                                                                  <td><h6>Brand Guidellines</h6></td>
                                                                  <td className="font-medium text-right text-gray-9">1</td>
                                                                  <td className="font-medium text-right text-gray-9">$5000</td>
                                                                  <td className="font-medium text-right text-gray-9">$100</td>
                                                                  <td className="font-medium text-right text-gray-9">$5000</td>
                                                              </tr>
                                                              <tr>
                                                                  <td><h6>Social Media Template</h6></td>
                                                                  <td className="font-medium text-right text-gray-9">1</td>
                                                                  <td className="font-medium text-right text-gray-9">$5000</td>
                                                                  <td className="font-medium text-right text-gray-9">$100</td>
                                                                  <td className="font-medium text-right text-gray-9">$5000</td>
                                                              </tr>
                                                          </tbody>
                                                      </table>
                                                  </div>
                                              </div>
                                              <div className="mb-3 border-b row">
                                                  <div className="col-md-7">
                                                      <div className="py-4">
                                                          <div className="mb-3">
                                                              <h6 className="mb-1">Terms and Conditions</h6>
                                                              <p>Please pay within 15 days from the date of invoice, overdue interest @ 14% will be charged on delayed payments.</p>
                                                          </div>
                                                          <div className="mb-3">
                                                              <h6 className="mb-1">Notes</h6>
                                                              <p>Please quote invoice number when remitting funds.</p>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <div className="col-md-5">
                                                      <div className="mb-2 pe-3 flex justify-between items-center border-b">
                                                          <p className="mb-0">Sub Total</p>
                                                          <p className="mb-2 font-medium text-gray-900">$5500</p>
                                                      </div>
                                                      <div className="mb-2 pe-3 flex justify-between items-center border-b">
                                                          <p className="mb-0">Discount(0%)</p>
                                                          <p className="mb-2 font-medium text-gray-900">$400</p>
                                                      </div>
                                                      <div className="mb-2 pe-3 flex justify-between items-center">
                                                          <p className="mb-0">VAT(5%)</p>
                                                          <p className="mb-2 font-medium text-gray-900">$54</p>
                                                      </div>
                                                      <div className="mb-2 pe-3 flex justify-between items-center">
                                                          <h5>Total Amount</h5>
                                                          <h5>$5775</h5>
                                                      </div>
                                                      <p className="text-xs">
                                                          Amount in Words : Dollar Five thousand Seven Seventy Five
                                                      </p>
                                                  </div>
                                              </div>
                                              <div className="mb-3 justify-end items-end text-right border-b row">
                                                  <div className="col-md-3">
                                                      <div className="text-right">
                                                          <img src="/assets/img/sign.svg" className="img-fluid" alt="sign" />
                                                      </div>
                                                      <div className="mb-3 text-right">
                                                          <h6 className="text-sm font-medium pe-3">Ted M. Davis</h6>
                                                          <p>Assistant Manager</p>
                                                      </div>
                                                  </div>
                                              </div>
                                              <div className="text-center">
                                                  <div className="mb-3">
                                                      <img src="/assets/img/logo.svg" className="img-fluid" alt="logo" />
                                                  </div>
                                                  <p className="mb-1 text-gray-900">Payment Made Via bank transfer / Cheque in the name of Thomas Lawler</p>
                                                  <div className="flex justify-center items-center">
                                                      <p className="mb-0 me-3 text-xs">Bank Name : <span className="text-gray-900">HDFC Bank</span></p>
                                                      <p className="mb-0 me-3 text-xs">Account Number : <span className="text-gray-900">45366287987</span></p>
                                                      <p className="text-xs">IFSC : <span className="text-gray-900">HDFC0018159</span></p>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
          				
          
                          <div className="mb-4 flex justify-center items-center">
                              <a href="#" className="me-2 flex justify-center items-center btn btn-primary"><i className="me-2 ti ti-printer"></i>Print Invoice</a>
                              <a href="#" className="border flex justify-center items-center btn btn-white"><i className="me-2 ti ti-copy"></i>Clone Invoice</a>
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
