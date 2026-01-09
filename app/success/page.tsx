import { MainWrapper } from "@/components/layout/main-wrapper";

export default function SuccessPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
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
          								<form action="two-step-verification.html" className="h-screen">
          									<div className="p-4 pb-0 h-screen flex flex-col justify-between">
          										<div className="mx-auto mb-5 text-center">
          											<img src="/assets/img/logo.svg" className="img-fluid" alt="Logo" />
          										</div>
          										<div className="">
                                                      <div className="text-center mb-3">
                                                          <img src="/assets/img/icons/success-tick.svg" alt="icon" className="mb-3 img-fluid" />
                                                          <h2 className="mb-2">Success</h2>
                                                          <p className="mb-0">Your new password has been successfully saved</p>
                                                      </div>
                                                      <div className="mb-3">
                                                          <button type="submit" className="w-full btn btn-primary">Back to Sign In</button>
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
      </div>
    </MainWrapper>
  );
}
