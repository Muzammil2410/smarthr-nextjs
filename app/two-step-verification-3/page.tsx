export default function TwoStepVerification3Page() {
  return (
    <div className="main-wrapper">
      
      	<div className="main-wrapper">
      
      		<div className="container-fuild">
      			<div className="overflow-hidden flex-wrap w-full relative block h-screen">
      				<div className="overflow-auto flex-wrap justify-center items-center h-screen row">
      					<div className="mx-auto h-screen col-md-4">
      						<form action="reset-password-3.html" className="h-screen digit-group">
      							<div className="p-4 pb-0 h-screen flex flex-col justify-between">
      								<div className="mx-auto mb-5 text-center">
      									<img src="/assets/img/logo.svg"
      										className="img-fluid" alt="Logo" />
      								</div>
      								<div className="">
      									<div className="text-center mb-3">
      										<h2 className="mb-2">2 Step Verification</h2>
      										<p className="mb-0">Please enter the OTP received to confirm your account ownership. A code has been send to ******doe@example.com</p>
      									</div>
      									<div className="text-center otp-input">
      										<div className="mb-3 flex items-center">
      											<input type="text" className="rounded py-2 text-center me-3 font-bold w-full py-sm-3 fs-26" id="digit-1" name="digit-1" data-next="digit-2" maxlength="1" />
      											<input type="text" className="rounded py-2 text-center me-3 font-bold w-full py-sm-3 fs-26" id="digit-2" name="digit-2" data-next="digit-3" data-previous="digit-1" maxlength="1" />
      											<input type="text" className="rounded py-2 text-center me-3 font-bold w-full py-sm-3 fs-26" id="digit-3" name="digit-3" data-next="digit-4" data-previous="digit-2" maxlength="1" />
      											<input type="text" className="rounded py-2 text-center font-bold w-full py-sm-3 fs-26" id="digit-4" name="digit-4" data-next="digit-5" data-previous="digit-3" maxlength="1" />
      										</div>
      										<div>
      											<div className="mb-3 badge bg-danger-transparent">
      												<p className="flex items-center"><i className="me-1 ti ti-clock"></i>09:59</p>
      											</div>
      											<div className="mb-3 flex justify-center">
      												<p className="text-gray-9">Didn't get the OTP? <a href="javascript:void(0);" className="text-primary">Resend OTP</a></p>
      											</div>
      										</div>
      									</div>
      									<div className="mb-3">
      										<button type="submit" className="w-full btn btn-primary">Verify & Proceed</button>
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
  );
}
