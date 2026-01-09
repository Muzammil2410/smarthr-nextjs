import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FormWizardPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          
          			<div className="content">
          
          				
          				<div className="page-header">
          					<div className="row">
          						<div className="col-sm-12">
          							<h3 className="page-title">Form Wizard</h3>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          
          					
          					<div className="col-lg-12">
          						<div className="card">
          							<div className="card-header">
          								<h4 className="mb-0 card-title">Basic Wizard</h4>
          							</div>
          							<div className="card-body twitter-bs-wizard">
          								<div className="wizard twitter-bs-wizard-nav">
                                              <ul className="mb-3 justify-center nav nav-tabs form-tab" id="myTab" role="tablist">
                                                  <li className="flex-1 nav-item" role="presentation" data-bs-toggle="tooltip" data-bs-placement="top" title="Seller Details">
                                                      <a className="rounded mx-auto flex items-center justify-center nav-link active" href="#step11" id="step1-tab" data-bs-toggle="tab" role="tab" aria-controls="step1" aria-selected="true">
                                                          <div className="step-icon" data-bs-toggle="tooltip" data-bs-placement="top"
          													title="Seller Details">
          													<i className="far fa-user"></i>
          												</div>
                                                      </a>
                                                  </li>
                                                  <li className="flex-1 nav-item" role="presentation" data-bs-toggle="tooltip" data-bs-placement="top" title="Company Document">
                                                      <a className="rounded mx-auto flex items-center justify-center nav-link" href="#step21" id="step2-tab" data-bs-toggle="tab" role="tab" aria-controls="step2" aria-selected="false">
                                                          <div className="step-icon" data-bs-toggle="tooltip" data-bs-placement="top"
          													title="Company Document">
          													<i className="fas fa-map-pin"></i>
          												</div>
                                                      </a>
                                                  </li>
                                                  <li className="flex-1 nav-item" role="presentation" data-bs-toggle="tooltip" data-bs-placement="top" title="Bank Details">
                                                      <a className="rounded mx-auto flex items-center justify-center nav-link" href="#step31" id="step3-tab" data-bs-toggle="tab" role="tab" aria-controls="step3" aria-selected="false">
                                                          <div className="step-icon" data-bs-toggle="tooltip" data-bs-placement="top"
          													title="Bank Details">
          													<i className="fas fa-credit-card"></i>
          												</div>
                                                      </a>
                                                  </li>
                                              </ul>
                                              <div className="tab-content" id="myTabContent">
                                                  <div className="tab-pane fade show active" role="tabpanel" id="step11" aria-labelledby="step1-tab">
                                                      <div className="mb-4">
                                                          <h5>Enter Your Personal Details</h5>
                                                      </div>
                                                      <form>
                                                          <div className="row">
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">First name</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label htmlFor="basicpill-lastname-input" className="form-label">Last name</label>
                                                                      <input type="text" className="form-control" id="basicpill-lastname-input" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="row">
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Phone</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Email</label>
                                                                      <input type="email" className="form-control" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </form>
                                                      <div className="flex items-center justify-end">
                                                          <a className="btn btn btn-primary next">Next</a>
                                                      </div>
                                                  </div>
                                                  <div className="tab-pane fade" role="tabpanel" id="step21" aria-labelledby="step2-tab">
                                                      <div className="mb-4">
                                                          <h5>Enter Your Address</h5>
                                                      </div>
                                                      <form>
                                                          <div className="row">
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Address 1</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Address 2</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="row">
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Landmark</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Town</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </form>
                                                      <div className="flex-wrap flex items-center justify-between gap-2">
                                                          <a className="me-2 btn btn btn-primary previous"> Back</a>
                                                          <a className="btn btn btn-primary next">Continue</a>
                                                      </div>
                                                  </div>
                                                  <div className="tab-pane fade" role="tabpanel" id="step31" aria-labelledby="step3-tab">
                                                      <div className="mb-4">
                                                          <h5>Payment Details</h5>
                                                      </div>
                                                      <form>
                                                          <div className="row">
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Name on Card</label>
                                                                      <input type="text" className="form-control" />
                                                                  </div>
                                                              </div>
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label className="form-label">Credit Card Type</label>
                                                                      <select className="form-select">
                                                                          <option selected>Select Card Type</option>
                                                                          <option value="AE">American Express</option>
                                                                          <option value="VI">Visa</option>
                                                                          <option value="MC">MasterCard</option>
                                                                          <option value="DI">Discover</option>
                                                                      </select>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="row">
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label htmlFor="basicpill-cardno-input" className="form-label">Credit Card Number</label>
                                                                      <input type="text" className="form-control" id="basicpill-cardno-input" />
                                                                  </div>
                                                              </div>
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label htmlFor="basicpill-card-verification-input" className="form-label">Card Verification Number</label>
                                                                      <input type="text" className="form-control" id="basicpill-card-verification-input" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          <div className="row">
                                                              <div className="col-lg-6">
                                                                  <div className="mb-3">
                                                                      <label htmlFor="basicpill-expiration-input" className="form-label">Expiration Date</label>
                                                                      <input type="text" className="form-control" id="basicpill-expiration-input" />
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </form>
                                                      <div className="flex-wrap flex items-center justify-between gap-2">
                                                          <a className="me-2 btn btn-primary previous">Previous</a>
                                                          <a className="btn btn-primary next" data-bs-toggle="modal" data-bs-target="#save_modal">Save Changes</a>
                                                      </div>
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
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
