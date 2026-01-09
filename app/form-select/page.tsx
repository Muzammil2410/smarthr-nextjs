import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FormSelectPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				
          				<div className="page-header">
          					<div className="row">
          						<div className="col-sm-12">
          							<h3 className="page-title">Form Select</h3>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Basics</h5>
          							</div>
          							<div className="card-body">
          								<select className="form-select" aria-label="Default select example">
          									<option selected>Open this select menu</option>
          									<option value="1">One</option>
          									<option value="2">Two</option>
          									<option value="3">Three</option>
          								</select>
          							</div>
          						</div>
          					</div>
          
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Sizing</h5>
          							</div>
          							<div className="card-body">
          								<select className="mb-3 form-select form-select-lg" aria-label=".form-select-lg example">
          									<option selected>Open this select menu</option>
          									<option value="1">One</option>
          									<option value="2">Two</option>
          									<option value="3">Three</option>
          								</select>
          
          								<select className="form-select form-select-sm" aria-label=".form-select-sm example">
          									<option selected>Open this select menu</option>
          									<option value="1">One</option>
          									<option value="2">Two</option>
          									<option value="3">Three</option>
          								</select>
          							</div>
          						</div>
          					</div>
          
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Multiple Select</h5>
          							</div>
          							<div className="card-body">
          								<select className="form-select" multiple aria-label="multiple select example">
          									<option selected>Open this select menu</option>
          									<option value="1">One</option>
          									<option value="2">Two</option>
          									<option value="3">Three</option>
          								</select>
          							</div>
          						</div>
          					</div>
          
          				</div>
          
          			</div>
          
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
