import { MainWrapper } from "@/components/layout/main-wrapper";

export default function Success2Page() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          	<div className="main-wrapper">
          
          		<div className="container-fuild">
          			<div className="overflow-hidden flex-wrap w-full relative block h-screen">
          				<div className="row">
          					<div className="col-lg-5">
          						<div className="flex-wrap hidden lg:flex items-center justify-center hidden h-screen bg-primary-transparent">
          							<div>
          								<img src="/assets/img/bg/authentication-bg-07.svg" alt="Img" />
          							</div>
          						</div>
          					</div>
          					<div className="col-lg-7 col-md-12 col-sm-12">
          						<div className="overflow-auto flex-wrap justify-center items-center h-screen row">
          							<div className="mx-auto h-screen col-md-7">
          								<form action="two-step-verification-2.html" className="h-screen">
          									<div className="p-4 pb-0 h-screen flex flex-col justify-between">
          										<div className="mx-auto mb-5 text-center">
          											<img src="/assets/img/logo.svg"
          												className="img-fluid" alt="Logo" />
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
