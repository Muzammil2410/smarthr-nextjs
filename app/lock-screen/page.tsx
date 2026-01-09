export default function LockScreenPage() {
  return (
    <div className="main-wrapper">
      
      	<div className="main-wrapper">
      
      		<div className="container">
      			<div className="justify-center row">
      				<div className="col-md-5">
      					<form action="index.html">
      						<div className="flex flex-col justify-between h-screen">
      							<div className="mx-auto p-4 text-center">
      								<img src="/assets/img/logo.svg" className="img-fluid" alt="Logo" />
      							</div>
      							<div className="card">
      								<div className="p-4 card-body">
      									<div className="mb-4 text-center">
      										<h2 className="mb-2">Welcome back! </h2>
      										<img src="/assets/img/profiles/avatar-12.jpg" alt="img" className="my-3 img-fluid avatar avatar-xxl rounded-pill" />
      										<h6 className="text-gray-900">Adrian Davies</h6>
      									</div>
      									<div className="mb-3">
      										<label className="form-label" >Password</label>
      										<div className="pass-group">
      											<input type="password" className="pass-input form-control" placeholder="Enter Your Password" />
      											<span className="ti toggle-password ti-eye-off"></span>
      										</div>
      									</div>
      									<button type="submit" className="w-full btn btn-primary">Sign In</button>
      								</div>								
      							</div>
      							<div className="p-4 text-center">
      								<div className="flex justify-center">
      									<a href="#" className="me-3 text-gray-9">Terms & Condition</a>
      									<a href="#" className="me-3 text-gray-9">Privacy</a>
      									<a href="#" className="me-3 text-gray-9">Help</a>
      								</div>
      								<div className="p-2 text-center">
      									<p className="mb-0 text-gray-9">Copyright &copy; 2024 - SmartHR</p>
      								</div>
      							</div>
      						</div>
      					</form>
      				</div>
      			</div>
      		</div>
      	</div>
      	
    </div>
  );
}
