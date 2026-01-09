import { MainWrapper } from "@/components/layout/main-wrapper";

export default function GalleryPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Gallery</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Pages
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Gallery</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="ms-2 head-icons">
                                  <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                      <i className="ti ti-chevrons-up"></i>
                                  </a>
                              </div>
                          </div>
                          
          
                          
                          <div className="card">
                              <div className="card-body">
                                  <div className="justify-center row row-gap-4">
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery-06.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery-06.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery-07.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery-07.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery-08.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery-08.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery-09.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery-09.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery-05.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery-05.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery-10.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery-10.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery-11.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery-11.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
                                      </div>
                                      <div className="col-lg-4 col-md-6 col-sm-12">
                                          <a href="assets/img/social/gallery-12.jpg" data-fancybox="gallery" className="gallery-item">
                                              <img src="/assets/img/social/gallery-12.jpg" className="rounded w-full img-fluid" alt="img" />
                                          </a>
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
