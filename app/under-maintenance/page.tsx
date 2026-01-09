import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UnderMaintenancePage() {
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
          								<div className="error-images">
          									<img src="/assets/img/bg/under-maintenance.svg" alt="image" className="img-fluid" />
          								</div>
          								<div className="text-center">
          									<div>
          										<h1 className="mb-3">Under Maintenance</h1>
          										<p className="text-center text-base">The server is in a maintenance mode, please come back later or <br />
          											<a href="#" className="text-primary">click here</a> to create ticket if it’s urgent </p>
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
      </div>
    </MainWrapper>
  );
}
