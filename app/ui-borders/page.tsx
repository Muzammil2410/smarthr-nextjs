import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiBordersPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="page-header">
          					<div className="page-title">
          						<h3>Borders</h3>
          					</div>
          				</div>
          				<div className="row">
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Borders</h5>
          							</div>
          							<div className="p-3 card-body">
          								<span className="border border-container"></span>
          								<span className="border-t border-container"></span>
          								<span className="border-r border-container"></span>
          								<span className="border-b border-container"></span>
          								<span className="border-l border-container"></span>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Remove Borders</h5>
          							</div>
          							<div className="p-3 card-body">
          								<span className="border-0 border-container"></span>
          								<span className="border border-top-0 border-container"></span>
          								<span className="border border-r-0 border-container"></span>
          								<span className="border border-bottom-0 border-container"></span>
          								<span className="border border-l-0 border-container"></span>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title"> Border Widths </h5>
          							</div>
          							<div className="p-3 card-body">
          								<span className="border border-container border-1"></span>
          								<span className="border border-container border-2"></span>
          								<span className="border border-container border-3"></span>
          								<span className="border border-container border-4"></span>
          								<span className="border border-container border-5"></span>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Border Colors</h5>
          							</div>
          							<div className="p-3 card-body">
          								<span className="border border-container border-primary"></span>
          								<span className="border border-container border-secondary"></span>
          								<span className="border border-container border-success"></span>
          								<span className="border border-container border-danger"></span>
          								<span className="border border-container border-warning"></span>
          								<span className="border border-container border-info"></span>
          								<span className="border border-container border-light"></span>
          								<span className="border border-container border-dark"></span>
          								<span className="border border-container border-white"></span>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Border color Styling
          								</div>
          							</div>
          							<div className="pb-3 card-body">
          								<div className="mb-4">
          									<label htmlFor="exampleFormControlInput1" className="form-label">Email
          										address</label>
          									<input type="email" className="form-control border-success"
          										id="exampleFormControlInput1" placeholder="name@example.com" />
          								</div>
          								<div className="pb-3 mb-4 text-red-600 border-b h4 border-danger">
          									Below Shows Danger Border
          								</div>
          								<div
          									className="p-3 border mb-1 bg-blue-600 border-l-0 text-gray-500 bg-opacity-10 border-info rounded-end">
          									Customizing borders with backgrounud colors
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Border with opacity
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="border p-2 mb-2 border-success">This is default success border</div>
          								<div className="border p-2 mb-2 border-success border-opacity-75">This is 75%
          									opacity
          									success border
          								</div>
          								<div className="border p-2 mb-2 border-success border-opacity-50">This is 50%
          									opacity
          									success border
          								</div>
          								<div className="border p-2 mb-2 border-success border-opacity-25">This is 25%
          									opacity
          									success border
          								</div>
          								<div className="border p-2 border-success border-opacity-10">This is 10% opacity
          									success
          									border
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Border Radius</h5>
          							</div>
          							<div className="pb-1 card-body">
          								<img src="/assets/img/profiles/avatar-01.jpg"
          									className="rounded mb-3 avatar-xxl avatar bd-placeholder-img" alt="img" />
          								<img src="/assets/img/profiles/avatar-02.jpg"
          									className="mb-3 avatar-xxl avatar d-placeholder-img rounded-top" alt="img" />
          								<img src="/assets/img/profiles/avatar-03.jpg"
          									className="mb-3 avatar-xxl avatar bd-placeholder-img rounded-end" alt="img" />
          								<img src="/assets/img/profiles/avatar-07.jpg"
          									className="mb-3 avatar-xxl avatar bd-placeholder-img rounded-bottom" alt="img" />
          								<img src="/assets/img/profiles/avatar-04.jpg"
          									className="mb-3 avatar-xxl avatar bd-placeholder-img rounded-start" alt="img" />
          								<img src="/assets/img/profiles/avatar-05.jpg"
          									className="mb-3 rounded-full avatar-xxl avatar bd-placeholder-img" alt="img" />
          								<img src="/assets/img/profiles/avatar-06.jpg"
          									className="mb-3 avatar-xxl avatar bd-placeholder-img rounded-pill" alt="img" />
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Sizes</h5>
          							</div>
          							<div className="pb-1 card-body">
          								<img src="/assets/img/profiles/avatar-01.jpg"
          									className="rounded mb-3 avatar-xxl avatar bd-placeholder-img" alt="img" />
          								<img src="/assets/img/profiles/avatar-02.jpg"
          									className="mb-3 avatar-xxl avatar d-placeholder-img rounded-top" alt="img" />
          								<img src="/assets/img/profiles/avatar-03.jpg"
          									className="mb-3 avatar-xxl avatar bd-placeholder-img rounded-end" alt="img" />
          								<img src="/assets/img/profiles/avatar-04.jpg"
          									className="mb-3 avatar-xxl avatar bd-placeholder-img rounded-start" alt="img" />
          								<img src="/assets/img/profiles/avatar-05.jpg"
          									className="mb-3 rounded-full avatar-xxl avatar bd-placeholder-img" alt="img" />
          								<img src="/assets/img/profiles/avatar-06.jpg"
          									className="mb-3 avatar-xxl avatar bd-placeholder-img rounded-pill" alt="img" />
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
