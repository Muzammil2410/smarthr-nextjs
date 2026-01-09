import { MainWrapper } from "@/components/layout/main-wrapper";

export default function JobGrid2Page() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="ms-0 page-wrapper job-wrapper">
          			<div className="px-0 content">
          				<div className="container">
          					<div className="row">
          						<div className="col-xxl-3 col-lg-4 theiaStickySidebar">
          							<div className="card shadow-none">
          								<div className="card-body">
          									<div className="mb-3 pb-3 flex items-center justify-between border-b">
          										<h5>Filter</h5>
          										<a href="#" className="text-red-600">Reset</a>
          									</div>
          									<div className="mb-3 relative input-icon">
          										<span className="input-icon-addon">
          											<i className="ti ti-map-pin-search"></i>
          										</span>
          										<input type="text" className="form-control" placeholder="Location" />
          									</div>
          									<div className="accordion todo-accordion" id="accordionExample">
          										<div className="pb-3 mb-3 border-b accordion-item">
          											<div className="accordion-header" id="headingTwo">
          												<div className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-controls="collapseTwo" aria-expanded="true" role="button">
          													<div className="flex items-center w-full">
          														<h5 className="font-medium">Salary Range</h5>
          														<div className="ms-auto">
          															<span><i className="fas fa-chevron-down"></i></span>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div id="collapseTwo" className="accordion-collapse collapse show" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
          												<div className="pt-3 mt-3 accordion-body">
          													<div className="filter-range">
          														<input type="text" id="range_03" />
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pb-3 mb-3 border-b accordion-item">
          											<div className="accordion-header" id="headingThree">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-controls="collapseThree" aria-expanded="false" role="button">
          													<div className="flex items-center w-full">
          														<h5 className="font-medium">Job Type</h5>
          														<div className="ms-auto">
          															<span><i className="fas fa-chevron-down"></i></span>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
          												<div className="pt-3 accordion-body">
          													<div className="mb-2 flex items-center justify-between">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm2" checked="" />
          															<label className="form-check-label" htmlFor="checkebox-sm2">
          																All
          															</label>
          														</div>
          														<span className="badge badge-dark-transparent">300</span>
          													</div>
          													<div className="mb-2 flex items-center justify-between">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm3" />
          															<label className="form-check-label" htmlFor="checkebox-sm3">
          																Full time
          															</label>
          														</div>
          														<span className="badge badge-dark-transparent">120</span>
          													</div>
          													<div className="mb-2 flex items-center justify-between">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm4" />
          															<label className="form-check-label" htmlFor="checkebox-sm4">
          																Part Time
          															</label>
          														</div>
          														<span className="badge badge-dark-transparent">80</span>
          													</div>
          													<div className="mb-2 flex items-center justify-between">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm5" />
          															<label className="form-check-label" htmlFor="checkebox-sm5">
          																Freelance
          															</label>
          														</div>
          														<span className="badge badge-dark-transparent">30</span>
          													</div>
          													<div className="mb-2 flex items-center justify-between">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm6" />
          															<label className="form-check-label" htmlFor="checkebox-sm6">
          																Internship
          															</label>
          														</div>
          														<span className="badge badge-dark-transparent">20</span>
          													</div>
          													<div className="mb-2 flex items-center justify-between">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm7" />
          															<label className="form-check-label" htmlFor="checkebox-sm7">
          																Contract
          															</label>
          														</div>
          														<span className="badge badge-dark-transparent">30</span>
          													</div>
          													<div className="flex items-center justify-between">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm8" />
          															<label className="form-check-label" htmlFor="checkebox-sm8">
          																Volunteer
          															</label>
          														</div>
          														<span className="badge badge-dark-transparent">20</span>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pb-3 mb-3 border-b accordion-item">
          											<div className="accordion-header" id="headingFour">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-controls="collapseFour" aria-expanded="false" role="button">
          													<div className="flex items-center w-full">
          														<h5 className="font-medium">Experience</h5>
          														<div className="ms-auto">
          															<span><i className="fas fa-chevron-down"></i></span>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
          												<div className="pt-3 accordion-body">
          													<div className="mb-2">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm9" />
          															<label className="form-check-label" htmlFor="checkebox-sm9">
          																Below 1 year
          															</label>
          														</div>
          													</div>
          													<div className="mb-2">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm10" />
          															<label className="form-check-label" htmlFor="checkebox-sm10">
          																1 - 3 years
          															</label>
          														</div>
          													</div>
          													<div className="mb-2">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm11" />
          															<label className="form-check-label" htmlFor="checkebox-sm11">
          																3 - 5 years
          															</label>
          														</div>
          													</div>
          													<div className="mb-2">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm12" />
          															<label className="form-check-label" htmlFor="checkebox-sm12">
          																5 - 10 years
          															</label>
          														</div>
          													</div>
          													<div>
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm13" />
          															<label className="form-check-label" htmlFor="checkebox-sm13">
          																More than 10 years
          															</label>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="pb-3 mb-3 border-b accordion-item">
          											<div className="accordion-header" id="headingFive">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-controls="collapseFive" aria-expanded="false" role="button">
          													<div className="flex items-center w-full">
          														<h5 className="font-medium">Work Type</h5>
          														<div className="ms-auto">
          															<span><i className="fas fa-chevron-down"></i></span>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#accordionExample">
          												<div className="pt-3 accordion-body">
          													<div className="mb-2">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm14" />
          															<label className="form-check-label" htmlFor="checkebox-sm14">
          																On Site
          															</label>
          														</div>
          													</div>
          													<div className="mb-2">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm15" />
          															<label className="form-check-label" htmlFor="checkebox-sm15">
          																Remote
          															</label>
          														</div>
          													</div>
          													<div>
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm16" />
          															<label className="form-check-label" htmlFor="checkebox-sm16">
          																Hybrid
          															</label>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          										<div className="mb-0 accordion-item">
          											<div className="accordion-header" id="headingSix">
          												<div className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-controls="collapseSix" aria-expanded="false" role="button">
          													<div className="flex items-center w-full">
          														<h5 className="font-medium">Experience Level</h5>
          														<div className="ms-auto">
          															<span><i className="fas fa-chevron-down"></i></span>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div id="collapseSix" className="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#accordionExample">
          												<div className="pt-3 accordion-body">
          													<div className="mb-2">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm17" />
          															<label className="form-check-label" htmlFor="checkebox-sm17">
          																Entry Level
          															</label>
          														</div>
          													</div>
          													<div className="mb-2">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm18" />
          															<label className="form-check-label" htmlFor="checkebox-sm18">
          																Mid Level
          															</label>
          														</div>
          													</div>
          													<div>
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value="" id="checkebox-sm19" />
          															<label className="form-check-label" htmlFor="checkebox-sm19">
          																Expert
          															</label>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="col-xxl-9 col-lg-8">
          							<div className="card">
          								<div className="p-3 card-body">
          									<div className="row g-3">
          										<div className="col-md-3">
          											<div>
          												<select className="select">
          													<option>Category</option>
          													<option>Software</option>
          												</select>
          											</div>
          										</div>
          										<div className="col-md-9">
          											<div className="flex items-center">
          												<div className="me-3 flex-1">
          													<input type="text" className="form-control" placeholder="Search" />
          												</div>
          												<div>
          													<a href="#" className="btn btn-primary">Search</a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="pb-1 mb-3 flex flex-col md:flex-row items-center justify-between border-b">
          								<div className="mb-2">
          									<h5>Total Jobs (68)</h5>
          								</div>
          								<div className="flex-wrap flex items-center right-content">
          			
          									<div className="me-2 mb-2">
          										<div className="border bg-white rounded p-1 me-2 flex items-center icon-list">
          											<a href="/job-list-2" className="me-1 btn btn-icon btn-sm"><i className="ti ti-list-tree"></i></a>
          											<a href="/job-grid-2" className="text-white bg-gray-900 btn btn-icon btn-sm active"><i className="ti ti-layout-grid"></i></a>
          										</div>
          									</div>
          									<div className="mb-2 dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          											Sort By : Newly Post
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Newly Post</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Month</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          							</div>
          							<div className="row">
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/apple.svg" className="w-auto h-auto" alt="icon" /></span>
          														</a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">Senior IOS Developer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													New York, USA
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													30, 000 - 35, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													2 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/php.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">Junior PHP Developer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Los Angeles, USA
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													20, 000 - 25, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													4 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/black.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">Network Engineer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Bristol, UK
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													30, 000 - 35, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													1 year of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/react.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">React Developer </a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Birmingham, UK
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													28, 000 - 32, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													3 years of experience
          												</p>
          											   
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/laravel.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">Laravel Developer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Washington, USA
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													32, 000 - 36, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													1 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/devops.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">DevOps Engineer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Coventry, UK
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													25, 000 - 35, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													6 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/android.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">Android Developer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Chicago, USA
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													28, 000 - 32, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													5 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/html.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">HTML Developer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Carlisle, UK
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													25, 000 - 28, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													3 years of experience
          												</p>
          											   
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/ui.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">UI/UX Designer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													UI/UX Designer
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													20, 000 - 25, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													4 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/grafic.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">Senior IOS Developer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													San Diego, USA
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													22, 000 - 28, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													3 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray"><img src="/assets/img/icons/angular.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">Angular Developer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Sheffield, UK
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													28, 000 - 30, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													2 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="col-xxl-4 col-md-6">
          									<div className="card">
          										<div className="card-body">
          											<div className="bg-gray-100 card">
          												<div className="p-3 card-body">
          													<div className="flex items-center">
          														<a href="/job-details" className="me-2">
          															<span className="avatar avatar-lg bg-gray-100"><img src="/assets/img/icons/nodejs.svg" className="w-auto h-auto" alt="icon" /></span></a>
          														<div>
          															<h6 className="mb-1 font-medium truncate"><a href="/job-details">Node js Developer</a></h6>
          															<p className="text-xs font-normal text-gray">25 Applicants</p>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="mb-3 flex flex-col">
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-map-pin-check text-gray-5"></i>
          													Boston, USA
          												</p>
          												<p className="mb-2 text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-currency-dollar text-gray-5"></i>
          													25, 000 - 28, 000 / month
          												</p>
          												<p className="text-gray-900 inline-flex items-center">
          													<i className="me-2 ti ti-briefcase text-gray-5"></i>
          													3 years of experience
          												</p>
          											</div>
          											<div className="mb-3">
          												<span className="me-1 badge badge-pink-transparent">Full Time</span>
          												<span className="badge bg-secondary-transparent">Expert</span>
          											</div>
          											<div className="mb-2 progress progress-xs">
          												<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 30%"></div>
          											</div>
          											<div>
          												<p className="text-xs font-normal text-gray">10 of 25 filled</p>
          											</div>
          											<div className="pt-3 mt-3 flex items-center justify-between border-t">
          												<p className="mb-0 inline-flex items-center text-gray-9">
          													<i className="me-1 ti ti-clock"></i>10 hours ago
          												</p>
          												<div>
          													<a href="#" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#apply_job">Apply Now </a>
          												</div>
          											</div>
          										</div>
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
