export default function ForgotPassword2Page() {
  return (
    <div className="main-wrapper">
      
      	<div className="main-wrapper">
      
      		<div className="container-fuild">
      			<div className="overflow-hidden flex-wrap w-full relative block h-screen">
      				<div className="row">
      					<div className="col-lg-5">
      						<div className="flex-wrap hidden lg:flex items-center justify-center hidden h-screen bg-primary-transparent">
      							<div>
      								<img src="/assets/img/bg/authentication-bg-04.svg" alt="Img" />
      							</div>
      						</div>
      					</div>
      					<div className="col-lg-7 col-md-12 col-sm-12">
      						<div className="overflow-auto flex-wrap justify-center items-center h-screen row">
      							<div className="mx-auto h-screen col-md-7">
      								<form action="email-verification-2.html" className="h-screen">
      									<div className="p-4 pb-0 h-screen flex flex-col justify-between">
      										<div className="mx-auto mb-5 text-center">
      											<img src="/assets/img/logo.svg" className="img-fluid" alt="Logo" />
      										</div>
      										<div className="">
      											<div className="text-center mb-3">
      												<h2 className="mb-2">Forgot Password?</h2>
      												<p className="mb-0">If you forgot your password, well, then we'll email you instructions to reset your password.</p>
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
      												<button type="submit" className="w-full btn btn-primary">Submit</button>
      											</div>
      											<div className="text-center">
      												<h6 className="mb-0 font-normal text-gray-900">Return to
      													<a href="/login-2" className="hover-a">Sign In</a>
      												</h6>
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
