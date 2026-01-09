import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ProfilePage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">Profile </h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Pages
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">Profile </li>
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
          						<div className="mb-3 pb-3 border-b">
          							<h4>Profile </h4>
          						</div>
          						<form action="profile.html">
          							<div className="mb-3 border-b">
          								<div className="row">
          									<div className="col-md-12">
          										<div>					
          											<h6 className="mb-3">Basic Information</h6>
          											<div className="flex-wrap rounded p-3 mb-4 flex items-center bg-gray-100 w-full row-gap-3">                                                
          												<div className="border me-2 flex-shrink-0 flex items-center justify-center rounded-full text-gray-900 avatar avatar-xxl border-dashed frames">
          													<i className="text-base ti ti-photo text-gray-3"></i>
          												</div>                                              
          												<div className="profile-upload">
          													<div className="mb-2">
          														<h6 className="mb-1">Profile Photo</h6>
          														<p className="text-xs">Recommended image size is 40px x 40px</p>
          													</div>
          													<div className="flex items-center profile-uploader">
          														<div className="me-2 drag-upload-btn btn btn-sm btn-primary">
          															Upload
          															<input type="file" className="form-control image-sign" multiple="" />
          														</div>
          														<a href="javascript:void(0);" className="btn btn-light btn-sm">Cancel</a>
          													</div>
          													
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="row">
          									<div className="col-md-6">
          										<div className="mb-3 items-center row">
          											<div className="col-md-4">
          												<label className="form-label mb-md-0">First Name</label>
          											</div>
          											<div className="col-md-8">
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="mb-3 items-center row">
          											<div className="col-md-4">
          												<label className="form-label mb-md-0">Last Name</label>
          											</div>
          											<div className="col-md-8">
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="mb-3 items-center row">
          											<div className="col-md-4">
          												<label className="form-label mb-md-0">Email</label>
          											</div>
          											<div className="col-md-8">
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="mb-3 items-center row">
          											<div className="col-md-4">
          												<label className="form-label mb-md-0">Phone</label>
          											</div>
          											<div className="col-md-8">
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="mb-3 border-b">
          								<h6 className="mb-3">Address Information</h6>
          								<div className="row">
          									<div className="col-md-12">
          										<div className="mb-3 items-center row">
          											<div className="col-md-2">
          												<label className="form-label mb-md-0">Address</label>
          											</div>
          											<div className="col-md-10">
          												<input type="text" className="form-control" />
          											</div>	
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="mb-3 items-center row">
          											<div className="col-md-4">
          												<label className="form-label mb-md-0">Country</label>
          											</div>
          											<div className="col-md-8">
          												<select className="select">
          													<option>Select</option>
          													<option>USA</option>
          													<option>Canada</option>
          													<option>Germany</option>
          													<option>France</option>
          												</select>
          											</div>	
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="mb-3 items-center row">
          											<div className="col-md-4">
          												<label className="form-label mb-md-0">State</label>
          											</div>
          											<div className="col-md-8">
          												<div>
          													<select className="select">
          														<option>Select</option>
          <option >California</option>
          <option>New York</option>
          <option>Texas</option>
          <option>Florida</option>
          
          													</select>
          												</div>
          											</div>	
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="mb-3 items-center row">
          											<div className="col-md-4">
          												<label className="form-label mb-md-0">City</label>
          											</div>
          											<div className="col-md-8">
          												<div>
          														<select className="select">
          															<option>Select</option>
          															<option >Los Angeles</option>
          															<option>San Diego</option>
          															<option>Fresno</option>
          															<option>San Francisco</option>
          															
          													</select>
          												</div>
          											</div>	
          										</div>
          					   				</div>
          									<div className="col-md-6">
          										<div className="mb-3 items-center row">
          											<div className="col-md-4">
          												<label className="form-label mb-md-0">Postal Code</label>
          											</div>
          											<div className="col-md-8">
          												<input type="text" className="form-control" />
          											</div>	
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="mb-3 border-b">
          								<h6 className="mb-3">Change Password</h6>
          								<div className="row">
          									<div className="col-md-4">
          										<div className="mb-3 items-center row">
          											<div className="col-md-5">
          												<label className="form-label mb-md-0">Current Password</label>
          											</div>
          											<div className="col-md-7">
          												<div className="pass-group">
          													<input type="password" className="pass-input form-control" />
          													<span className="ti toggle-password ti-eye-off"></span>
          												</div>
          											</div>	
          										</div>
          									</div>
          									<div className="col-md-4">
          										<div className="mb-3 items-center row">
          											<div className="col-md-5">
          												<label className="form-label mb-md-0">New Password</label>
          											</div>
          											<div className="col-md-7">
          												<div className="pass-group">
          													<input type="password" className="pass-inputs form-control" />
          													<span className="ti toggle-passwords ti-eye-off"></span>
          												</div>
          											</div>	
          										</div>
          									</div>
          									<div className="col-md-4">
          										<div className="mb-3 items-center row">
          											<div className="col-md-5">
          												<label className="form-label mb-md-0">Confirm Password</label>
          											</div>
          											<div className="col-md-7">
          												<div className="pass-group">
          													<input type="password" className="pass-inputa form-control" />
          													<span className="ti toggle-passworda ti-eye-off"></span>
          												</div>
          											</div>	
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="flex items-center justify-end">
          								<button type="button" className="border me-3 btn btn-outline-light">Cancel</button>
          								<button type="submit" className="btn btn-primary">Save</button>
          							</div>
          						</form>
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
