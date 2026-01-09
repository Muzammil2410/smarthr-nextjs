export default function Register2Page() {
  return (
    <div className="main-wrapper">
      
      	<div className="main-wrapper">
      
      		<div className="container-fuild">
      			<div className="overflow-hidden flex-wrap w-full relative block h-screen">
      				<div className="row">
      					<div className="col-lg-5">
      						<div className="flex-wrap hidden lg:flex items-center justify-center hidden h-screen bg-primary-transparent">
      							<div>
      								<img src="/assets/img/bg/authentication-bg-02.svg" alt="Img" />
      							</div>
      						</div>
      					</div>
      					<div className="col-lg-7 col-md-12 col-sm-12">
      						<div className="overflow-auto flex-wrap justify-center items-center h-screen row">
      							<div className="mx-auto h-screen col-md-7">
      								<form action="login-2.html" className="h-screen">
      									<div className="p-4 pb-0 h-screen flex flex-col justify-between">
      										<div className="mx-auto mb-5 text-center">
      											<img src="/assets/img/logo.svg" className="img-fluid" alt="Logo" />
      										</div>
      										<div className="">
      											<div className="text-center mb-3">
      												<h2 className="mb-2">Sign Up</h2>
      												<p className="mb-0">Please enter your details to sign up</p>
      											</div>
      											<div className="mb-3">
      												<label className="form-label">Name</label>
      												<div className="input-group">
      													<input type="text" value="" className="border-r-0 form-control" />
      													<span className="border-l-0 input-group-text">
      														<i className="ti ti-user"></i>
      													</span>
      												</div>
      											</div>
      											<div className="mb-3">
      												<label className="form-label">Email Address</label>
      												<div className="input-group">
      													<input type="text" value="" className="border-r-0 form-control" />
      													<span className="border-l-0 input-group-text">
      														<i className="ti ti-mail"></i>
      													</span>
      												</div>
      											</div>
      											<div className="mb-3">
      												<label className="form-label">Password</label>
      												<div className="pass-group">
      													<input type="password" className="pass-input form-control" />
      													<span className="ti toggle-password ti-eye-off"></span>
      												</div>
      											</div>
      											<div className="mb-3">
      												<label className="form-label">Confirm Password</label>
      												<div className="pass-group">
      													<input type="password" className="pass-inputs form-control" />
      													<span className="ti toggle-passwords ti-eye-off"></span>
      												</div>
      											</div>
      											<div className="mb-3 flex items-center justify-between">
      												<div className="flex items-center">
      													<div className="mb-0 form-check form-check-md">
      														<input className="form-check-input" id="remember_me" type="checkbox" />
      														<label htmlFor="remember_me" className="mt-0 text-gray-900 form-check-label">Agree to <span className="text-primary">Terms & Privacy</span></label>
      													</div>
      												</div>
      											</div>
      											<div className="mb-3">
      												<button type="submit" className="w-full btn btn-primary">Sign Up</button>
      											</div>
      											<div className="text-center">
      												<h6 className="mb-0 font-normal text-gray-900">Already have an account?
      													<a href="/login-2" className="hover-a">Sign In</a>
      												</h6>
      											</div>
      											<div className="login-or">
      												<span className="span-or">Or</span>
      											</div>
      											<div className="mt-2">
      												<div className="flex-wrap flex items-center justify-center">
      													<div className="text-center me-2 flex-1">
      														<a href="javascript:void(0);"
      															className="p-2 flex items-center justify-center br-10 btn btn-info">
      															<img className="m-1 img-fluid" src="/assets/img/icons/facebook-logo.svg" alt="Facebook" />
      														</a>
      													</div>
      													<div className="text-center me-2 flex-1">
      														<a href="javascript:void(0);"
      															className="p-2 border flex items-center justify-center br-10 btn btn-outline-light">
      															<img className="m-1 img-fluid" src="/assets/img/icons/google-logo.svg" alt="Facebook" />
      														</a>
      													</div>
      													<div className="text-center flex-1">
      														<a href="javascript:void(0);"
      															className="p-2 bg-gray-900 flex items-center justify-center br-10 btn btn-dark">
      															<img className="m-1 img-fluid" src="/assets/img/icons/apple-logo.svg" alt="Apple" />
      														</a>
      													</div>
      												</div>
      											</div>
      										</div>
      										<div className="mt-5 pb-4 text-center">
      											<p className="mb-0 text-gray-9">Copyright &copy; 2024 - Smarthr</p>
      										</div>
      									</div>
      								</form>
      							</div>
      
      						</div>
      					</div>
      				</div>
      			</div>
      		</div>
      	</div>
      	
    </div>
  );
}
