import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ComingSoonPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				<div className="Page-wrapper">
          					<div className="flex-wrap justify-center items-center row">
          						<div className="mx-auto flex justify-end items-center col-md-8">
          							<div className="flex flex-col items-center justify-center comming-soon-pg">
          								<div className="mb-4 p-4">
          									<img src="/assets/img/logo.svg" alt="logo" className="img-fluid" />
          								</div>
          								<div>
          									<img src="/assets/img/bg/coming-soon.svg" alt="image" className="img-fluid" />
          								</div>
          								<ul className="mb-3 inline-flex items-center justify-center">
          									<li className="me-2 me-sm-3">
          										<div className="flex flex-col items-center">
          											<div className="mb-2 border rounded p-2 bg-primary flex items-center justify-center flex-col counts-card px-sm-4 py-sm-3">
          												<h3 className="text-white days fs-sm-30 fs-24">54</h3>
          											</div>
          											<p className="font-medium text-base text-gray-9">Days</p>
          										</div>
          									</li>
          									<li className="mb-4 me-2 font-bold text-gray fs-30 me-sm-3">:</li>
          									<li className="me-2 me-sm-3">
          										<div className="flex flex-col items-center">
          											<div className="mb-2 border rounded p-2 bg-primary flex items-center justify-center flex-col counts-card px-sm-4 py-sm-3">
          												<h3 className="text-white hours fs-sm-30 fs-24">2</h3>
          											</div>
          											<p className="font-medium text-base text-gray-9">Hours</p>
          										</div>
          										<li className="mb-4 me-2 font-bold text-gray fs-30 me-sm-3">:</li>
          									<li className="me-2 me-sm-3">
          										<div className="flex flex-col items-center">
          											<div className="mb-2 border rounded p-2 bg-primary flex items-center justify-center flex-col counts-card px-sm-4 py-sm-3">
          												<h3 className="text-white minutes fs-sm-30 fs-24">54</h3>
          											</div>
          											<p className="font-medium text-base text-gray-9">Minutes</p>
          										</div>
          									</li>
          									<li className="mb-4 me-2 font-bold text-gray fs-30 me-sm-3">:</li>
          									<li>
          										<div className="flex flex-col items-center">
          											<div className="mb-2 border rounded p-2 bg-primary flex items-center justify-center flex-col counts-card px-sm-4 py-sm-3">
          												<h3 className="text-white seconds fs-sm-30 fs-24">10</h3>
          											</div>
          											<p className="font-medium text-base text-gray-9">Seconds</p>
          										</div>
          									</li>
          								</ul>
          								<div>
          									<p className="text-center text-base text-gray-9">Please check back later, We are working hard  to get <br /> everything  just  right.</p>
          									<div className="subscribe-form">
          										<div className="mb-3 relative">
          											<p className="text-center mb-3 font-medium text-base flex text-gray-9">Subscribe to get notified</p>
          											<div className="border p-2 rounded ps-0 flex items-center bg-transparent">
          												<input type="email" className="border-0 form-control bg-transparent" placeholder="Enter Your Email" />
          												<a href="javascript:void(0);" className="btn btn-primary">Subscribe</a>
          											</div>
          										</div>
          									</div>
          									<div className="flex-wrap pb-4 flex justify-center items-center">
          										<a href="#" className="me-2 rounded-full flex items-center justify-center btn btn-primary btn-icon btn-sm"><i className="text-base ti ti-brand-facebook"></i></a>
          										<a href="#" className="me-2 rounded-full flex items-center justify-center btn btn-primary btn-icon btn-sm"><i className="text-base ti ti-brand-twitter"></i></a>
          										<a href="#" className="me-2 rounded-full flex items-center justify-center btn btn-primary btn-icon btn-sm"><i className="text-base ti ti-brand-linkedin"></i></a>
          										<a href="#" className="rounded-full flex items-center justify-center btn btn-primary btn-icon btn-sm"><i className="text-base ti ti-brand-instagram"></i></a>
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
