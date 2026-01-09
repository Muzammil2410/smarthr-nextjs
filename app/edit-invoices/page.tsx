import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EditInvoicesPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="items-center row">
          					<div className="mx-auto col-md-10">
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-4 flex items-center justify-between">
          									<a href="/invoices" className="text-sm font-medium items-center inline-flex back-icon">
          										<span className="me-2 flex justify-center items-center rounded-full">
          											<i className="text-xs ti ti-arrow-left"></i>
          										</span>
          										Back to List
          									</a>
          									<a href="#" className="text-primary text-decoration-underline" data-bs-toggle="modal" data-bs-target="#invoice_preview">
          										Preview 
          									</a>
          								</div>
          
          								
          								<div className="p-3 rounded mb-3 bg-gray-100">
          									<div className="mb-3 flex justify-between items-center">
          										<h5>From</h5>
          										<a href="#" className="font-medium text-gray-900"><span className="me-2 text-gray"><i className="ti ti-edit"></i></span>Edit Details</a>
          									</div>
          									<div>
          										<h4 className="mb-1">Thomas Lawler</h4>
          										<p className="mb-1">2077 Chicago Avenue Orosi, CA 93647</p>
          										<p className="mb-1">Email : <span className="text-gray-900">Tarala2445@example.com</span></p>
          										<p>Phone : <span className="text-gray-900">+1 987 654 3210</span></p>
          									</div>
          								</div>
          								
          
          								
          								<div className="mb-3 border-b">
          									<h4 className="mb-2">Invoice Details</h4>
          									<div className="mb-2">
          										<label className="form-label">Invoice Title</label>
          										<input type="text" className="form-control" value="Design & development of Website" />
          									</div>
          									<div className="row">
          										<div className="col-md-4 col-sm-12">
          											<div className="mb-3">
          												<label className="form-label">Invoice No</label>
          												<input type="text" className="form-control" value="INV-1454" />
          											</div>
          										</div>
          										<div className="col-md-4 col-sm-12">
          											<div className="mb-3">
          												<label className="form-label">Invoice Date</label>
          												<div className="me-2 relative w-full input-icon">
          													<span className="input-icon-addon">
          														<i className="ti ti-calendar"></i>
          													</span>
          													<input type="text" className="form-control datetimepicker" placeholder="dd/mm/yyyy" />
          												</div>
          											</div>
          										</div>
          										<div className="col-md-4 col-sm-12">
          											<div className="mb-3">
          												<label className="form-label">Due Date</label>
          												<div className="me-2 relative w-full input-icon">
          													<span className="input-icon-addon">
          														<i className="ti ti-calendar"></i>
          													</span>
          													<input type="text" className="form-control datetimepicker" placeholder="dd/mm/yyyy" />
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								
          
          								
          								<div className="mb-3 border-b">
          									<h4 className="mb-2">Payment Details</h4>
          									
          									<div className="row">
          										<div className="col-lg-3 col-md-6 col-sm-12">
          											<div className="mb-3">
          												<div className="flex justify-between items-center">
          													<label className="form-label">Customer</label>
          													<a href="#" className="text-primary font-medium flex items-center" data-bs-toggle="modal" data-bs-target="#add_customer">
          														<i className="me-2 ti ti-plus"></i>Add New
          													</a>
          												</div>
          												<input type="text" className="form-control" value="Anthony Lewis" />
          											</div>
          										</div>
          										<div className="col-lg-3 col-md-6 col-sm-12">
          											<div className="mb-3">
          												<label className="form-label">Reference Number</label>
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          										<div className="col-lg-3 col-md-6 col-sm-12">
          											<div className="mb-3">
          												<label className="form-label">Select Payment Type</label>
          												<select className="select">
          													<option>Select</option>
          													<option selected>Credit</option>
          													<option>Debit</option>
          												</select>
          											</div>
          										</div>
          										<div className="col-lg-3 col-md-6 col-sm-12">
          											<div className="mb-3">
          												<label className="form-label">Bank Details</label>
          												<select className="select">
          													<option>Select</option>
          													<option selected>Bank of America</option>
          													<option>U.S. Bank</option>
          												</select>
          											</div>
          										</div>
          									</div>
          								</div>
          								
          
          								
          								<div className="mb-3 border-b">
          									<h4 className="mb-2">Add Items</h4>
          									<div className="border rounded p-3 mb-3">
          										<div className="add-description-info">									
          											<div className="row">
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label className="form-label">Description</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          												<div className="col-md-6">
          													<div className="row">
          														<div className="col-md-4">
          															<div className="mb-3">
          																<label className="form-label">Qty</label>
          																<input type="text" className="form-control" />
          															</div>
          														</div>
          														<div className="col-md-4">
          															<div className="mb-3">
          																<label className="form-label">Discount</label>
          																<input type="text" className="form-control" />
          															</div>
          														</div>
          														<div className="col-md-4">
          															<div className="mb-3">
          																<label className="form-label">Rate</label>
          																<input type="text" className="form-control" />
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<a href="javascript:void(0);" className="text-primary font-medium flex items-center add-more-description"><i className="me-2 ti ti-plus"></i>Add New</a>
          									</div>
          								</div>
          								
          
          								
          								<div>
          									<h4 className="mb-2">Additional Details</h4>
          									<div className="mb-3">
          										<label className="form-label"> Description</label>
          										<textarea className="form-control" rows="3" ></textarea>
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Notes</label>
          										<textarea className="form-control" rows="3"></textarea>
          									</div>
          								</div>
          								
          
          								<div className="flex-wrap flex justify-end items-center row-gap-3">
          									<a href="#" className="flex justify-center items-center btn btn-dark"><i className="me-2 ti ti-printer"></i>Save as Draft</a>
          									<a href="#" className="ms-2 flex justify-center items-center btn btn-primary"><i className="me-2 ti ti-copy"></i>Save & Send</a>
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
