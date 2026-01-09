import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UnderConstructionPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				<div className="Page-wrapper">
          					<div className="justify-center items-center row">
          						<div className="mx-auto flex justify-center items-center col-md-8">
          							<div>
          								<div className="p-4 text-center">
          									<img src="/assets/img/logo.svg" alt="logo" className="img-fluid" />
          								</div>
          								<div className="mb-4 error-images">
          									<img src="/assets/img/bg/under-construction.svg" alt="image" className="img-fluid" />
          								</div>
          								<div className="text-center">
          									<h1 className="mb-3">Under Construction</h1>
          									<p className="text-center text-base">We're currently upgrading our platform to serve 
          										you better <br /> Stay tuned for exciting updates!
          									</p>
          									<div className="pb-4 flex justify-center">
          										<a href="/dashboard" className="flex items-center btn btn-primary"><i className="me-2 ti ti-arrow-left"></i>Back to Dashboard</a>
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
