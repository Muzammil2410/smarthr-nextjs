import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FileManagerPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h2 className="mb-1">File Manager</h2>
          						<nav>
          							<ol className="mb-0 breadcrumb">
          								<li className="breadcrumb-item">
          									<a href="/dashboard"><i className="ti ti-smart-home"></i></a>
          								</li>
          								<li className="breadcrumb-item">
          									Application
          								</li>
          								<li className="breadcrumb-item active" aria-current="page">File Manager</li>
          							</ol>
          						</nav>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="me-2 mb-2">
          							<div className="relative input-icon-start">
          								<span className="input-icon-addon">
          									<i className="ti ti-calendar"></i>
          								</span>
          								<input type="text" className="form-control"  placeholder="Search Files / Folders" />
          							</div>
          						</div>
          						<div className="me-2 mb-2">
          							<div className="dropdown">
          								<a href="javascript:void(0);" className="inline-flex items-center dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          									All Files
          								</a>
          								<ul className="p-3 dropdown-menu dropdown-menu-end">
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">All Files</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Music</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Video</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Documents</a>
          									</li>
          									<li>
          										<a href="javascript:void(0);" className="rounded-sm dropdown-item">Photos</a>
          									</li>
          								</ul>
          							</div>
          						</div>
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_folder" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Create Folder</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          
          				<div className="row">
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card bg-lightdanger-gradient">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<div className="flex items-center">
          										<img src="/assets/img/icons/dropbox.svg" alt="img" />
          										<h5 className="ms-2">Dropbox</h5>
          									</div>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          											<i className="ti ti-dots"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Open</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-trash"></i>Delete All</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-status-change"></i>Reset</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-2 progress progress-xs flex-grow-1">
          									<div className="rounded progress-bar bg-pink" role="progressbar" style="width: 20%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="flex items-center justify-between">
          									<p className="mb-0">200 Files</p>
          									<p className="mb-0 text-title">28GB</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card bg-lightpink-gradient">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<div className="flex items-center">
          										<img src="/assets/img/icons/drive.svg" alt="img" />
          										<h5 className="ms-2">Google Drive</h5>
          									</div>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          											<i className="ti ti-dots"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Open</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-trash"></i>Delete All</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-status-change"></i>Reset</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-2 progress progress-xs flex-grow-1">
          									<div className="rounded progress-bar bg-pink" role="progressbar" style="width: 80%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="flex items-center justify-between">
          									<p className="mb-0">144 Files</p>
          									<p className="mb-0 text-title">54GB</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card bg-lightsuccess-gradient">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<div className="flex items-center">
          										<img src="/assets/img/icons/cloud.svg" alt="img" />
          										<h5 className="ms-2">Cloud Storage</h5>
          									</div>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          											<i className="ti ti-dots"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Open</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-trash"></i>Delete All</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-status-change"></i>Reset</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-2 progress progress-xs flex-grow-1">
          									<div className="rounded progress-bar bg-purple" role="progressbar" style="width: 50%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="flex items-center justify-between">
          									<p className="mb-0">144 Files</p>
          									<p className="mb-0 text-title">54GB</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-lg-3 col-md-6">
          						<div className="flex-1 card bg-lightpurple-gradient">
          							<div className="card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<div className="flex items-center">
          										<img src="/assets/img/icons/storage.svg" alt="img" />
          										<h5 className="ms-2">Internal Storage</h5>
          									</div>
          									<div className="dropdown">
          										<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          											<i className="ti ti-dots"></i>
          										</a>
          										<ul className="p-3 dropdown-menu dropdown-menu-end">
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Open</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-trash"></i>Delete All</a>
          											</li>
          											<li>
          												<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-status-change"></i>Reset</a>
          											</li>
          										</ul>
          									</div>
          								</div>
          								<div className="mb-2 progress progress-xs flex-grow-1">
          									<div className="rounded progress-bar bg-purple" role="progressbar" style="width: 20%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="flex items-center justify-between">
          									<p className="mb-0">144 Files</p>
          									<p className="mb-0 text-title">54GB</p>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-xl-3 theiaStickySidebar">
          						<div className="card">
          							<div className="p-3 card-body">
          								<div className="p-2 mb-3 shadow-xs">
          									<div className="flex items-center justify-between">
          										<div className="overflow-hidden flex items-center">
          											<span className="avatar">
          												<img src="/assets/img/profiles/avatar-29.jpg" alt="img" className="rounded-full" />
          											</span>
          											<div className="overflow-hidden ms-2">
          												<h5 className="truncate">James Hong</h5>
          												<p className="text-xs truncate">Jnh343@example.com</p>
          											</div>
          										</div>
          										<div className="ms-2 dropdown">
          											<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          												<i className="ti ti-dots"></i>
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-1 ti ti-edit"></i>Edit</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          								<div className="mb-3 text-center file-drop">
          									<span className="text-white mb-2 bg-primary avatar avatar-sm">
          										<i className="text-base ti ti-upload"></i>
          									</span>
          									<h6 className="mb-2">Drop files here</h6>
          									<p className="mb-0 text-xs">Browse and chose the files you want to upload from your computer</p>
          									<input type="file" />
          								</div>
          								<div className="block files-list nav">
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center active"><i className="me-2 ti ti-folder-up"></i>All Folder / Files</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-star"></i>Drive</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-octahedron"></i>Dropbox</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-share-2"></i>Shared with Me</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-file"></i>Document</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-clock-hour-11"></i>Recent File</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-star"></i>Important</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-music"></i>Media</a>
          								</div>
          							</div>
          						</div>
          
          						
          						<div className="card">
          							<div className="p-3 card-body">
          								<div className="mb-2 flex items-center justify-between">
          									<h4 className="mb-2">Storage Details</h4>
          									<span className="mb-2 badge badge-success">Used 77%</span>
          								</div>
          								<div id="storage-chart"></div>
          								<div className="mb-3 flex items-center justify-between">
          									<div className="overflow-hidden flex items-center">
          										<span className="avatar avatar-md bg-transparent-info">
          											<i className="text-xl text-blue-600 ti ti-music"></i>
          										</span>
          										<div className="overflow-hidden ms-2">
          											<h6 className="truncate">Music</h6>
          											<p className="truncate">35 Files</p>
          										</div>
          									</div>
          									<p className="text-title">8.5 GB</p>
          								</div>
          								<div className="mb-3 flex items-center justify-between">
          									<div className="overflow-hidden flex items-center">
          										<span className="avatar avatar-md bg-transparent-warning">
          											<i className="text-xl text-yellow-600 fa-regular fa-file-audio"></i>
          										</span>
          										<div className="overflow-hidden ms-2">
          											<h6 className="truncate">Video</h6>
          											<p className="truncate">145 Files</p>
          										</div>
          									</div>
          									<p className="text-title">2 GB</p>
          								</div>
          								<div className="mb-3 flex items-center justify-between">
          									<div className="overflow-hidden flex items-center">
          										<span className="avatar avatar-md bg-transparent-secondary">
          											<i className="text-xl text-secondary ti ti-file-description"></i>
          										</span>
          										<div className="overflow-hidden ms-2">
          											<h6 className="truncate">Documents</h6>
          											<p className="truncate">487 Files</p>
          										</div>
          									</div>
          									<p className="text-title">24.5 GB</p>
          								</div>
          								<div className="mb-3 flex items-center justify-between">
          									<div className="overflow-hidden flex items-center">
          										<span className="avatar avatar-md bg-transparent-purple">
          											<i className="text-xl ti ti-photo text-purple"></i>
          										</span>
          										<div className="overflow-hidden ms-2">
          											<h6 className="truncate">Photos</h6>
          											<p className="truncate">35 Files</p>
          										</div>
          									</div>
          									<p className="text-title">8.5 GB</p>
          								</div>
          								<div className="mb-0 flex items-center justify-between">
          									<div className="overflow-hidden flex items-center">
          										<span className="avatar avatar-md bg-transparent-purple">
          											<i className="text-xl ti ti-file-type-doc text-pink"></i>
          										</span>
          										<div className="overflow-hidden ms-2">
          											<h6 className="truncate">Other</h6>
          											<p className="truncate">487 Files</p>
          										</div>
          									</div>
          									<p className="text-title">16.2 GB</p>
          								</div>
          							</div>
          						</div>
          						
          
          						
          						<div className="card bg-black bg-01">
          							<div className="text-center card-body">
          								<img src="/assets/img/icons/upgrade.svg" alt="img" className="mb-3" />
          								<h6 className="mb-3 text-white">Upgrade to Pro for Unlimited Storage</h6>
          								<a href="javascript:void(0);" className="btn btn-white btn-sm">Upgrade Now<i className="ms-1 ti ti-arrow-right"></i></a>
          							</div>
          						</div>
          						
          
          					</div>
          					
          
          					<div className="col-xl-9">
          
          						
          						<div className="mb-4 border-b">
          							<div className="mb-2 flex items-center justify-between">
          								<h4 className="mb-2">Quick Access</h4>
          								<div>
          									<a href="javascript:void(0);" className="mb-2 me-3 font-medium link-default">Close</a>
          									<a href="javascript:void(0);" className="mb-2 font-medium link-default">View All</a>
          								</div>
          							</div>
          							<div className="justify-center row row-cols-xxl-5 row-cols-xl-3 row-cols-sm-3 row-cols-1">
          								<div className="flex col">
          									<div className="border-0 flex-1 card access-wrap">
          										<div className="text-center card-body">
          											<img src="/assets/img/icons/file.svg" alt="img" className="mb-3" />
          											<h6 className="mb-2 font-medium"><a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview">Final Change.doc</a></h6>
          											<span className="badge badge-dark-transparent">2.4 GB</span>
          										</div>
          										<span className="access-rate rating-select"><i className="ti ti-star-filled filled"></i></span>
          									</div>
          								</div>
          								<div className="flex col">
          									<div className="border-0 flex-1 card access-wrap">
          										<div className="text-center card-body">
          											<img src="/assets/img/icons/pdf-icon.svg" alt="img" className="mb-3" />
          											<h6 className="mb-2 font-medium"><a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview">Marklist.pdf</a></h6>
          											<span className="badge badge-dark-transparent">2.4 GB</span>
          										</div>
          										<span className="access-rate rating-select"><i className="ti ti-star"></i></span>
          									</div>
          								</div>
          								<div className="flex col">
          									<div className="border-0 flex-1 card access-wrap">
          										<div className="text-center card-body">
          											<img src="/assets/img/icons/image.svg" alt="img" className="mb-3" />
          											<h6 className="mb-2 font-medium"><a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview">Nature.png</a></h6>
          											<span className="badge badge-dark-transparent">2.4 GB</span>
          										</div>
          										<span className="access-rate rating-select"><i className="ti ti-star-filled filled"></i></span>
          									</div>
          								</div>
          								<div className="flex col">
          									<div className="border-0 flex-1 card access-wrap">
          										<div className="text-center card-body">
          											<img src="/assets/img/icons/xls-icon.svg" alt="img" className="mb-3" />
          											<h6 className="mb-2 font-medium"><a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview">List.xlsx</a></h6>
          											<span className="badge badge-dark-transparent">2.4 GB</span>
          										</div>
          										<span className="access-rate rating-select"><i className="ti ti-star"></i></span>
          									</div>
          								</div>
          								<div className="flex col">
          									<div className="border-0 flex-1 card access-wrap">
          										<div className="text-center card-body">
          											<img src="/assets/img/icons/folder-icon.svg" alt="img" className="mb-3" />
          											<h6 className="mb-2 font-medium"><a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview">Group Photos</a></h6>
          											<span className="badge badge-dark-transparent">2.4 GB</span>
          										</div>
          										<span className="access-rate rating-select"><i className="ti ti-star"></i></span>
          									</div>
          								</div>							
          							</div>
          						</div>
          						
          
          						
          						<div className="mb-4 border-b">
          							<div className="mb-2 flex items-center justify-between">
          								<h4 className="mb-2">Recent Videos</h4>
          								<div className="mb-2 dropdown">
          									<a href="javascript:void(0);" className="dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          										Last 7 Days
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 1 month</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 1 year</a>
          										</li>
          									</ul>
          								</div>
          							</div>
          							<div className="owl-carousel video-section">
          								<div className="video-wrap">
          									<video width="100" height="100" className="js-player" crossorigin playsinline poster="assets/img/file-manager/video-01.jpg">
          										<source src="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4" type="video/mp4">
          									</video>
          									<div className="flex items-center justify-between video-content">
          										<h6 className="font-medium"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">Inertia  Movie</a></h6>
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="rating-select">
          												<i className="ti ti-star-filled filled"></i>
          											</a>
          											<div className="ms-2 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          													<i className="ti ti-dots"></i>
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          													</li>
          													<li><hr className="my-2 dropdown-divider"></li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          													</li>
          												</ul>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="video-wrap">
          									<video width="100" height="100" className="js-player" crossorigin playsinline poster="assets/img/file-manager/video-02.jpg">
          										<source src="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4" type="video/mp4">
          									</video>
          									<div className="flex items-center justify-between video-content">
          										<h6 className="font-medium"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">2028 Nov 10.mp4</a></h6>
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="rating-select">
          												<i className="ti ti-star-filled filled"></i>
          											</a>
          											<div className="ms-2 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          													<i className="ti ti-dots"></i>
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          													</li>
          													<li><hr className="my-2 dropdown-divider"></li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          													</li>
          												</ul>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="video-wrap">
          									<video width="100" height="100" className="js-player" crossorigin playsinline poster="assets/img/file-manager/video-03.jpg">
          										<source src="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4" type="video/mp4">
          									</video>
          									<div className="flex items-center justify-between video-content">
          										<h6 className="font-medium"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">AI Liquid Color</a></h6>
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="rating-select">
          												<i className="ti ti-star-filled filled"></i>
          											</a>
          											<div className="ms-2 dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          													<i className="ti ti-dots"></i>
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          													</li>
          													<li><hr className="my-2 dropdown-divider"></li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          													</li>
          												</ul>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          
          						
          						<div className="mb-4 border-b">
          							<div className="mb-2 flex items-center justify-between">
          								<h4 className="mb-2">Recent Folders</h4>
          								<div className="mb-2 dropdown">
          									<a href="javascript:void(0);" className="dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          										Last 7 Days
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 7 Days</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 1 month</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last 1 year</a>
          										</li>
          									</ul>
          								</div>
          							</div>
          							<div className="owl-carousel folders-carousel">
          								<div className="bg-white flex items-center justify-between folder-wrap">
          									<div className="flex items-center">
          										<span className="text-yellow-600 fs-30">
          											<i className="ti ti-folder-filled"></i>
          										</span>
          										<div className="ms-2">
          											<h6 className="mb-1"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">Personal Assets</a></h6>
          											<div className="flex items-center">
          												<p className="mb-0 me-2 text-xs">2.4 GB</p>
          												<p className="mb-0 text-xs flex items-center"><i className="me-2 ti ti-circle-filled fs-6 text-title"></i>135 files</p>
          											</div>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/profiles/avatar-19.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          											</span>
          										</div>
          										<div className="ms-2 dropdown">
          											<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          												<i className="ti ti-dots"></i>
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          												</li>
          												<li><hr className="my-2 dropdown-divider"></li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          								<div className="bg-white flex items-center justify-between folder-wrap">
          									<div className="flex items-center">
          										<span className="text-yellow-600 fs-30">
          											<i className="ti ti-folder-filled"></i>
          										</span>
          										<div className="ms-2">
          											<h6 className="mb-1"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">Document</a></h6>
          											<div className="flex items-center">
          												<p className="mb-0 me-2 text-xs">4 GB</p>
          												<p className="mb-0 text-xs flex items-center"><i className="me-2 ti ti-circle-filled fs-6 text-title"></i>15 files</p>
          											</div>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<div className="avatar-list-stacked avatar-group-sm">
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          											</span>
          											<span className="avatar avatar-rounded">
          												<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          											</span>
          										</div>
          										<div className="ms-2 dropdown">
          											<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          												<i className="ti ti-dots"></i>
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          												</li>
          												<li><hr className="my-2 dropdown-divider"></li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          								<div className="bg-white flex items-center justify-between folder-wrap">
          									<div className="flex items-center">
          										<span className="text-yellow-600 fs-30">
          											<i className="ti ti-folder-filled"></i>
          										</span>
          										<div className="ms-2">
          											<h6 className="mb-1"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">Handyimages</a></h6>
          											<div className="flex items-center">
          												<p className="mb-0 me-2 text-xs">1.4 GB</p>
          												<p className="mb-0 text-xs flex items-center"><i className="me-2 ti ti-circle-filled fs-6 text-title"></i>115 files</p>
          											</div>
          										</div>
          									</div>
          									<div className="flex items-center">
          										<div className="ms-2 dropdown">
          											<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          												<i className="ti ti-dots"></i>
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          												</li>
          												<li><hr className="my-2 dropdown-divider"></li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          
          						
          						<div className="mb-4 border-b">
          							<div className="mb-2 flex items-center justify-between">
          								<h4 className="mb-2"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">Recent Files</a></h4>
          								<div className="mb-2 dropdown">
          									<a href="javascript:void(0);" className="dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          										Last Modified
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Newest to Oldest</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Last Modified</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Oldest to Newest</a>
          										</li>
          									</ul>
          								</div>
          							</div>
          							<div className="owl-carousel files-carousel">
          								<div className="files-wrap">
          									<div className="p-5 flex items-center justify-center bg-transparent-dark files-icon">
          										<i className="ti ti-file-description fs-24 text-title"></i>
          									</div>
          									<div className="bg-white p-3 flex items-center justify-between files-content">
          										<h6 className="font-medium">customer_data.txt</h6>
          										<div className="ms-2 dropdown">
          											<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          												<i className="ti ti-dots"></i>
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          												</li>
          												<li><hr className="my-2 dropdown-divider"></li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          								<div className="files-wrap">
          									<div className="p-5 flex items-center justify-center bg-transparent-dark files-icon">
          										<i className="ti ti-file-type-pdf fs-24 text-title"></i>
          									</div>
          									<div className="bg-white p-3 flex items-center justify-between files-content">
          										<h6 className="font-medium truncate"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">video_player_installer_setup.rar</a></h6>
          										<div className="ms-2 dropdown">
          											<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          												<i className="ti ti-dots"></i>
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          												</li>
          												<li><hr className="my-2 dropdown-divider"></li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          								<div className="files-wrap">
          									<div className="p-5 flex items-center justify-center bg-transparent-dark files-icon">
          										<i className="fa-regular fa-file-audio fs-24 text-title"></i>
          									</div>
          									<div className="bg-white p-3 flex items-center justify-between files-content">
          										<h6 className="font-medium truncate"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">recording.mp3</a></h6>
          										<div className="ms-2 dropdown">
          											<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          												<i className="ti ti-dots"></i>
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          												</li>
          												<li><hr className="my-2 dropdown-divider"></li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          								<div className="files-wrap">
          									<div className="p-5 flex items-center justify-center bg-transparent-dark files-icon">
          										<i className="fa-solid fa-file-zipper fs-24 text-title"></i>
          									</div>
          									<div className="bg-white p-3 flex items-center justify-between files-content">
          										<h6 className="font-medium"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview">header_file.zip</a></h6>
          										<div className="ms-2 dropdown">
          											<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown">
          												<i className="ti ti-dots"></i>
          											</a>
          											<ul className="p-3 dropdown-menu dropdown-menu-end">
          												<li>
          													<a href="javascript:void(0);" data-bs-toggle="offcanvas" data-bs-target="#preview" className="rounded-sm dropdown-item"><i className="me-2 ti ti-folder-open"></i>Preview</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-copy"></i>Duplicate</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-arrow-left-right"></i>Move</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-user-plus"></i>Invite</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-share-3"></i>Share Link</a>
          												</li>
          												<li><hr className="my-2 dropdown-divider"></li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>View Details</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-download"></i>Download</a>
          												</li>
          												<li>
          													<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          												</li>
          											</ul>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          
          						
          						<div className="mb-2 flex items-center justify-between">
          							<h4 className="mb-2">Files</h4>
          							<div className="flex items-center">
          								<div className="mb-2 me-2 dropdown">
          									<a href="javascript:void(0);" className="dropdown-toggle btn btn-white" data-bs-toggle="dropdown">
          										Sort By : Docs Type
          									</a>
          									<ul className="p-3 dropdown-menu dropdown-menu-end">
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Docs</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Pdf</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Image</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Folder</a>
          										</li>
          										<li>
          											<a href="javascript:void(0);" className="rounded-sm dropdown-item">Xml</a>
          										</li>
          									</ul>
          								</div>
          								<a href="javascript:void(0);" className="mb-2 font-medium link-primary">View All</a>
          							</div>
          						</div>
          						<div className="mb-4 custom-datatable-filter table-responsive">
          							<table className="table datatable">
          								<thead className="thead-light">
          									<tr>
          										<th className="no-sort">
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" id="select-all" />
          											</div>
          										</th>
          										<th>Name</th>
          										<th>Size</th>
          										<th>Type</th>
          										<th>Modified</th>
          										<th>Share</th>
          										<th></th>
          									</tr>
          								</thead>
          								<tbody>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="bg-gray-100 avatar avatar-md"  data-bs-toggle="offcanvas" data-bs-target="#preview" >
          													<img src="/assets/img/icons/file-01.svg" className="img-fluid"
          														alt="img" /></a>
          												<div className="ms-2">
          													<p className="mb-0 font-medium text-title"><a href="#"  data-bs-toggle="offcanvas" data-bs-target="#preview" >Secret</a></p>
          												</div>
          											</div>
          										</td>
          										<td>7.6 MB</td>
          										<td>Doc</td>
          										<td>
          											<p className="mb-0 text-title">Mar 15, 2025</p>
          											<span>05:00:14 PM</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-27.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-29.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-12.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 rating-select">
          													<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          												</div>
          												<div className="dropdown">
          													<a href="#"
          														className="flex items-center justify-center"
          														data-bs-toggle="dropdown" aria-expanded="false">
          														<i className="text-sm ti ti-dots"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-right">
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-trash"></i>Permanent Delete
          															</a>
          														</li>
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-edit-circle"></i>Restore File
          															</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="bg-gray-100 avatar avatar-md"  data-bs-toggle="offcanvas" data-bs-target="#preview" >
          													<img src="/assets/img/icons/file-02.svg" className="img-fluid"
          														alt="img" /></a>
          												<div className="ms-2">
          													<p className="mb-0 font-medium text-title"><a href="#"  data-bs-toggle="offcanvas" data-bs-target="#preview" >Sophie Headrick</a></p>
          												</div>
          											</div>
          										</td>
          										<td>7.4 MB</td>
          										<td>PDF</td>
          										<td>
          											<p className="mb-0 text-title">Jan 8, 2025</p>
          											<span>08:20:13 PM</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-16.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 rating-select">
          													<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          												</div>
          												<div className="dropdown">
          													<a href="#"
          														className="flex items-center justify-center"
          														data-bs-toggle="dropdown" aria-expanded="false">
          														<i className="text-sm ti ti-dots"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-right">
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-trash"></i>Permanent Delete
          															</a>
          														</li>
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-edit-circle"></i>Restore File
          															</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          													<img src="/assets/img/icons/file-03.svg" className="img-fluid"
          														alt="img" /></a>
          												<div className="ms-2">
          													<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Gallery</a></p>
          												</div>
          											</div>
          										</td>
          										<td>6.1 MB</td>
          										<td>Image</td>
          										<td>
          											<p className="mb-0 text-title">Aug 6, 2025</p>
          											<span>04:10:12 PM</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-02.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-03.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-05.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          												</span>
          												<a className="bg-primary avatar avatar-rounded text-fixed-white" href="javascript:void(0);">
          													+1
          												</a>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 rating-select">
          													<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          												</div>
          												<div className="dropdown">
          													<a href="#"
          														className="flex items-center justify-center"
          														data-bs-toggle="dropdown" aria-expanded="false">
          														<i className="text-sm ti ti-dots"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-right">
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-trash"></i>Permanent Delete
          															</a>
          														</li>
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-edit-circle"></i>Restore File
          															</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          													<img src="/assets/img/icons/file-04.svg" className="img-fluid"
          														alt="img" /></a>
          												<div className="ms-2">
          													<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Doris Crowley</a></p>
          												</div>
          											</div>
          										</td>
          										<td>5.2 MB</td>
          										<td>Folder</td>
          										<td>
          											<p className="mb-0 text-title">Jan 6, 2025</p>
          											<span>03:40:14 PM</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-06.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-10.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 rating-select">
          													<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          												</div>
          												<div className="dropdown">
          													<a href="#"
          														className="flex items-center justify-center"
          														data-bs-toggle="dropdown" aria-expanded="false">
          														<i className="text-sm ti ti-dots"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-right">
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-trash"></i>Permanent Delete
          															</a>
          														</li>
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-edit-circle"></i>Restore File
          															</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</td>
          									</tr>
          									<tr>
          										<td>
          											<div className="form-check form-check-md">
          												<input className="form-check-input" type="checkbox" />
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center file-name-icon">
          												<a href="#" className="bg-gray-100 avatar avatar-md" data-bs-toggle="offcanvas" data-bs-target="#preview" >
          													<img src="/assets/img/icons/file-05.svg" className="img-fluid"
          														alt="img" /></a>
          												<div className="ms-2">
          													<p className="mb-0 font-medium text-title"><a href="#" data-bs-toggle="offcanvas" data-bs-target="#preview" >Cheat_codez</a></p>
          												</div>
          											</div>
          										</td>
          										<td>8 MB</td>
          										<td>Xml</td>
          										<td>
          											<p className="mb-0 text-title">Oct 12, 2025</p>
          											<span>05:00:14 PM</span>
          										</td>
          										<td>
          											<div className="avatar-list-stacked avatar-group-sm">
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-04.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-28.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-14.jpg" alt="img" />
          												</span>
          												<span className="avatar avatar-rounded">
          													<img className="border border-white" src="/assets/img/profiles/avatar-15.jpg" alt="img" />
          												</span>
          											</div>
          										</td>
          										<td>
          											<div className="flex items-center">
          												<div className="me-2 rating-select">
          													<a href="javascript:void(0);"><i className="ti ti-star"></i></a>
          												</div>
          												<div className="dropdown">
          													<a href="#"
          														className="flex items-center justify-center"
          														data-bs-toggle="dropdown" aria-expanded="false">
          														<i className="text-sm ti ti-dots"></i>
          													</a>
          													<ul className="p-3 dropdown-menu dropdown-menu-right">
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-trash"></i>Permanent Delete
          															</a>
          														</li>
          														<li>
          															<a className="rounded-sm dropdown-item" href="#">
          																<i className="me-2 ti ti-edit-circle"></i>Restore File
          															</a>
          														</li>
          													</ul>
          												</div>
          											</div>
          										</td>
          									</tr>
          								</tbody>
          							</table>
          						</div>
          						
          
          					</div>
          
          				</div>
          
          			</div>
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="#" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
