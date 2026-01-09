import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiToastsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="page-header">
          					<div className="page-title">
          						<h3>Toastr</h3>
          					</div>
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Live example
          								</div>
          							</div>
          							<div className="card-body">
          								<button type="button" className="btn btn-primary btn-wave" id="liveToastBtn">Show live
          									toast</button>
          								<div className="p-3 fixed toast-container top-0 end-0">
          									<div id="liveToast" className="toast" role="alert" aria-live="assertive"
          										aria-atomic="true">
          										<div className="toast-header text-default">
          
          											<strong className="me-auto">Toast</strong>
          											<small>11 mins ago</small>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Hello, world! This is a toast message.
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Color schemes
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="border-0 mb-4 items-center toast text-bg-primary fade show"
          									role="alert" aria-live="assertive" aria-atomic="true">
          									<div className="flex">
          										<div className="toast-body">
          											Hello, world! This is the Primary toast message.
          										</div>
          										<button type="button" className="me-2 btn-close btn-close-white m-auto"
          											data-bs-dismiss="toast" aria-label="Close"></button>
          									</div>
          								</div>
          								<div className="border-0 mb-4 items-center toast text-bg-secondary fade show"
          									role="alert" aria-live="assertive" aria-atomic="true">
          									<div className="flex">
          										<div className="toast-body">
          											Hello, world! This is the Secondary toast.
          										</div>
          										<button type="button" className="me-2 btn-close btn-close-white m-auto"
          											data-bs-dismiss="toast" aria-label="Close"></button>
          									</div>
          								</div>
          								<div className="border-0 mb-4 items-center toast text-bg-success fade show"
          									role="alert" aria-live="assertive" aria-atomic="true">
          									<div className="flex">
          										<div className="toast-body">
          											Hello, world! This is the Success toast message.
          										</div>
          										<button type="button" className="me-2 btn-close btn-close-white m-auto"
          											data-bs-dismiss="toast" aria-label="Close"></button>
          									</div>
          								</div>
          								<div className="border-0 items-center toast text-bg-info fade show" role="alert"
          									aria-live="assertive" aria-atomic="true">
          									<div className="flex">
          										<div className="toast-body">
          											Hello, world! This is the info toast message.
          										</div>
          										<button type="button" className="me-2 btn-close btn-close-white m-auto"
          											data-bs-dismiss="toast" aria-label="Close"></button>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Basic example
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
          									<div className="toast-header text-default">
          										<strong className="me-auto">Toast</strong>
          										<small>11 mins ago</small>
          										<button type="button" className="btn-close" data-bs-dismiss="toast"
          											aria-label="Close"></button>
          									</div>
          									<div className="toast-body">
          										Hello, world! This is a toast message.
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Stacking
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="toast-container position-static">
          									<div className="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="toast-header text-default">
          											<strong className="me-auto">Toast</strong>
          											<small className="text-gray-500">just now</small>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											See? Just like this.
          										</div>
          									</div>
          									<div className="mb-0 toast fade show" role="alert" aria-live="assertive"
          										aria-atomic="true">
          										<div className="toast-header text-default">
          											<strong className="me-auto">Toast</strong>
          											<small className="text-gray-500">2 seconds ago</small>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Heads up, toasts will stack automatically
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-4">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Translucent
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
          									<div className="toast-header text-default">
          										<strong className="me-auto">Toast</strong>
          										<small className="text-gray-500">11 mins ago</small>
          										<button type="button" className="btn-close" data-bs-dismiss="toast"
          											aria-label="Close"></button>
          									</div>
          									<div className="toast-body">
          										Hello, world! This is a toast message.
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Custom content
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 items-center toast fade show" role="alert" aria-live="assertive"
          									aria-atomic="true">
          									<div className="flex">
          										<div className="toast-body">
          											Hello, world! This is a toast message.
          										</div>
          										<button type="button" className="me-2 btn-close m-auto" data-bs-dismiss="toast"
          											aria-label="Close">
          										</button>
          									</div>
          								</div>
          								<div>
          									<span className="my-4 text-gray-500">
          										Alternatively, you can also add additional controls and components to
          										toasts.
          									</span>
          								</div>
          								<div className="mt-2 toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
          									<div className="toast-body">
          										Hello, world! This is a toast message.
          										<div className="mt-2 pt-2 border-t">
          											<button type="button" className="btn btn-primary btn-sm btn-wave">Take
          												action</button>
          											<button type="button" className="btn btn-secondary btn-sm btn-wave"
          												data-bs-dismiss="toast">Close</button>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Color Variants Live
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="btn-list">
          									<button type="button" className="me-2 btn btn-primary-light btn-wave"
          										id="primaryToastBtn">Primary</button>
          									<button type="button" className="me-2 btn btn-secondary-light btn-wave"
          										id="secondaryToastBtn">secondary</button>
          									<button type="button" className="me-2 btn btn-warning-light btn-wave"
          										id="warningToastBtn">warning</button>
          									<button type="button" className="me-2 btn btn-info-light btn-wave"
          										id="infoToastBtn">info</button>
          									<button type="button" className="me-2 btn btn-success-light btn-wave"
          										id="successToastBtn">success</button>
          									<button type="button" className="me-2 btn btn-danger-light btn-wave"
          										id="dangerToastBtn">danger</button>
          								</div>
          								<div className="p-3 fixed toast-container top-0 end-0">
          									<div id="primaryToast" className="toast colored-toast bg-primary-transparent"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="secondaryToast" className="toast colored-toast bg-secondary-transparent"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-secondary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="warningToast" className="toast colored-toast bg-warning-transparent"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-yellow-600 toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="infoToast" className="toast colored-toast bg-info-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-blue-600 toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="successToast" className="toast colored-toast bg-success-transparent"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-green-600 toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="dangerToast" className="toast colored-toast bg-danger-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-red-600 toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Solid Background Toasts
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="btn-list">
          									<button type="button" className="me-2 btn btn-primary btn-wave"
          										id="solidprimaryToastBtn">Primary</button>
          									<button type="button" className="me-2 btn btn-secondary btn-wave"
          										id="solidsecondaryToastBtn">secondary</button>
          									<button type="button" className="me-2 btn btn-warning btn-wave"
          										id="solidwarningToastBtn">warning</button>
          									<button type="button" className="me-2 btn btn-info btn-wave"
          										id="solidinfoToastBtn">info</button>
          									<button type="button" className="me-2 btn btn-success btn-wave"
          										id="solidsuccessToastBtn">success</button>
          									<button type="button" className="me-2 btn btn-danger btn-wave"
          										id="soliddangerToastBtn">danger</button>
          								</div>
          								<div className="p-3 fixed toast-container top-0 end-0">
          									<div id="solid-primaryToast" className="bg-primary toast colored-toast text-fixed-white"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="solid-secondaryToast"
          										className="bg-secondary toast colored-toast text-fixed-white" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-secondary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="solid-warningToast" className="bg-yellow-600 toast colored-toast text-fixed-white"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-yellow-600 toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="solid-infoToast" className="bg-blue-600 toast colored-toast text-fixed-white"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-blue-600 toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="solid-successToast" className="bg-green-600 toast colored-toast text-fixed-white"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-green-600 toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          									<div id="solid-dangerToast" className="bg-red-600 toast colored-toast text-fixed-white"
          										role="alert" aria-live="assertive" aria-atomic="true">
          										<div className="bg-red-600 toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				
          				<div className="row">
          					<div className="col-xl-12">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Toast Placements
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="btn-list">
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="topleftToastBtn">Top Left</button>
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="topcenterToastBtn">Top Center</button>
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="toprightToastBtn">Top Right</button>
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="middleleftToastBtn">Middle Left</button>
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="middlecenterToastBtn">Middle Center</button>
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="middlerightToastBtn">Middle Right</button>
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="bottomleftToastBtn">Bottom Left</button>
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="bottomcenterToastBtn">Bottom Center</button>
          									<button type="button" className="me-2 btn btn-outline-primary btn-wave"
          										id="bottomrightToastBtn">Bottom Right</button>
          								</div>
          								<div className="p-3 fixed toast-container top-0 start-0">
          									<div id="topleft-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          								<div className="p-3 fixed toast-container top-0 start-50 translate-middle-x">
          									<div id="topcenter-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          								<div className="p-3 fixed toast-container top-0 end-0">
          									<div id="topright-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          								<div className="p-3 fixed toast-container top-50 start-0 translate-middle-y">
          									<div id="middleleft-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          								<div className="fixed toast-container top-50 start-50 translate-middle">
          									<div id="middlecenter-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          								<div className="p-3 fixed toast-container top-50 end-0 translate-middle-y">
          									<div id="middleright-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          								<div className="p-3 fixed toast-container bottom-0 start-0">
          									<div id="bottomleft-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          								<div className="p-3 fixed toast-container bottom-0 start-50 translate-middle-x">
          									<div id="bottomcenter-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          								<div className="p-3 fixed toast-container bottom-0 end-0">
          									<div id="bottomright-Toast"
          										className="text-primary toast colored-toast bg-primary-transparent" role="alert"
          										aria-live="assertive" aria-atomic="true">
          										<div className="bg-primary toast-header text-fixed-white">
          											<strong className="me-auto">Toast</strong>
          											<button type="button" className="btn-close" data-bs-dismiss="toast"
          												aria-label="Close"></button>
          										</div>
          										<div className="toast-body">
          											Your,toast message here.
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xl-12">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Aligning Toast Using Flexbox
          								</div>
          							</div>
          							<div className="p-1 card-body">
          								<div className="p-3 flex bd-example bd-example-toasts">
          									<div aria-live="polite" aria-atomic="true"
          										className="flex justify-center items-center w-full">
          										<div className="toast fade show shadow-lg" role="alert" aria-live="assertive"
          											aria-atomic="true">
          											<div className="toast-header text-default">
          												<strong className="me-auto">Toast</strong>
          												<small>11 mins ago</small>
          												<button type="button" className="btn-close" data-bs-dismiss="toast"
          													aria-label="Close"></button>
          											</div>
          											<div className="toast-body">
          												Hello, world! This is a toast message.
          											</div>
          										</div>
          									</div>
          								</div>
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
