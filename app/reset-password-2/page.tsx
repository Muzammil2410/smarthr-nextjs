export default function ResetPassword2Page() {
  return (
    <div className="main-wrapper">
      
      	<div className="main-wrapper">
      
      		<div className="container-fuild">
      			<div className="overflow-hidden flex-wrap w-full relative block h-screen">
      				<div className="row">
      					<div className="col-lg-5">
      						<div className="flex-wrap hidden lg:flex items-center justify-center hidden h-screen bg-primary-transparent">
      							<div>
      								<img src="/assets/img/bg/authentication-bg-06.svg" alt="Img" />
      							</div>
      						</div>
      					</div>
      					<div className="col-lg-7 col-md-12 col-sm-12">
      						<div className="overflow-auto flex-wrap justify-center items-center h-screen row">
      							<div className="mx-auto h-screen col-md-7">
      								<form action="success-2.html" className="h-screen">
      									<div className="p-4 pb-0 h-screen flex flex-col justify-between">
      										<div className="mx-auto mb-5 text-center">
      											<img src="/assets/img/logo.svg"
      												className="img-fluid" alt="Logo" />
      										</div>
      										<div className="">
                                                  <div className="text-center mb-3">
                                                      <h2 className="mb-2">Reset Password</h2>
                                                      <p className="mb-0">Your new password must be different from previous used
                                                          passwords.</p>
                                                  </div>
                                                  <div>
                                                      <div className="mb-3 input-block">
                                                          <div className="mb-3">
                                                              <label className="form-label">Password</label>
                                                              <div className="pass-group" id="passwordInput">
                                                                  <input type="password" className="form-control pass-input" />
                                                                  <span className="ti toggle-password ti-eye-off"></span>
                                                              </div>
                                                          </div>
                                                          <div className="flex password-strength" id="passwordStrength">
                                                              <span id="poor"></span>
                                                              <span id="weak"></span>
                                                              <span id="strong"></span>
                                                              <span id="heavy"></span>
                                                          </div>
                                                          <div id="passwordInfo" className="mb-2"></div>
                                                          <p className="text-xs">Use 8 or more characters with a mix of letters, numbers &
                                                              symbols.</p>
                                                      </div>
                                                      <div className="mb-3">
                                                          <label className="form-label">Confirm Password</label>
                                                          <div className="pass-group">
                                                              <input type="password" className="pass-inputs form-control" />
                                                              <span className="ti toggle-passwords ti-eye-off"></span>
                                                          </div>
                                                      </div>
                                                      <div className="mb-3">
                                                          <button type="submit" className="w-full btn btn-primary">Submit</button>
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
