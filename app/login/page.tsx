export default function LoginPage() {
  return (
    <div className="main-wrapper">
      
      	<div className="main-wrapper">
      
      		<div className="container-fuild">
      			<div className="overflow-hidden flex-wrap w-full relative block h-screen">
      				<div className="row">
      					<div className="col-lg-5">
      						<div className="flex-wrap relative hidden lg:flex items-center justify-center hidden h-screen login-background">
      							<div className="bg-overlay-img">
      								<img src="/assets/img/bg/bg-01.png" className="bg-1" alt="Img" />
      								<img src="/assets/img/bg/bg-02.png" className="bg-2" alt="Img" />
      								<img src="/assets/img/bg/bg-03.png" className="bg-3" alt="Img" />
      							</div>
      							<div className="w-full authentication-card">
      								<div className="border w-full authen-overlay-item">
      									<h1 className="text-white display-1">Empowering people <br /> through seamless HR <br /> management.</h1>
      									<div className="mx-auto my-4 authen-overlay-img">
      										<img src="/assets/img/bg/authentication-bg-01.png" alt="Img" />
      									</div>
      									<div>
      										<p className="text-white text-center text-xl font-semibold">Efficiently manage your workforce, streamline <br /> operations effortlessly.</p>
      									</div>
      								</div>
      							</div>
      						</div>
      					</div>
      					<div className="col-lg-7 col-md-12 col-sm-12">
      						<div className="overflow-auto flex-wrap justify-center items-center h-screen row">
      							<div className="mx-auto h-screen col-md-7">
      								<form action="index.html" className="h-screen">
      									<div className="p-4 pb-0 h-screen flex flex-col justify-between">
      										<div className="mx-auto mb-5 text-center">
      											<img src="/assets/img/logo.svg"
      												className="img-fluid" alt="Logo" />
      										</div>
      										<div className="">
      											<div className="text-center mb-3">
      												<h2 className="mb-2">Sign In</h2>
      												<p className="mb-0">Please enter your details to sign in</p>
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
      											<div className="mb-3 flex items-center justify-between">
      												<div className="flex items-center">
      													<div className="mb-0 form-check form-check-md">
      														<input className="form-check-input" id="remember_me" type="checkbox" />
      														<label htmlFor="remember_me" className="mt-0 form-check-label">Remember Me</label>
      													</div>
      												</div>
      												<div className="text-right">
      													<a href="/forgot-password" className="link-danger">Forgot Password?</a>
      												</div>
      											</div>
      											<div className="mb-3">
      												<button type="submit" className="w-full btn btn-primary">Sign In</button>
      											</div>
      											<div className="text-center">
      												<h6 className="mb-0 font-normal text-gray-900">Don’t have an account? 
      													<a href="/register" className="hover-a"> Create Account</a>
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
