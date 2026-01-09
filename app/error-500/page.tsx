export default function Error500Page() {
  return (
    <div className="main-wrapper">
      
      	<div className="main-wrapper">
      
      		<div className="container">
      			<div>
      				<div className="justify-center items-center row">
      					
      					<div className="mx-auto flex justify-center items-center col-md-8">
      						<div>
      							<div className="p-4 text-center">
      								<img src="/assets/img/logo.svg" alt="logo" className="img-fluid" />
      							</div>
      							<div className="mb-4 error-images">
      								<img src="/assets/img/bg/error-500.svg" alt="image" className="img-fluid" />
      							</div>
      							<div className="text-center">
      								<h1 className="mb-3">Oops, something went wrong</h1>
      								<p className="text-center text-base">Server Error 500. We apologise and are fixing the <br /> problem. Please try again at a  later stage</p>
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
  );
}
