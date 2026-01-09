import { MainWrapper } from "@/components/layout/main-wrapper";

export default function SocialFeedPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper">
          			<div className="content">
          				<div className="row">
          					<div className="col-xl-3 theiaStickySidebar">
          						<div className="card">
          							<div className="card-body">
          								<div className="rounded p-3 mb-4 bg-gray-100">
          									<div className="text-center mb-3">
          										<a href="javascript:void(0);" className="avatar avatar-xl online avatar-rounded">
          											<img src="/assets/img/users/user-11.jpg" alt="Img" />
          										</a>
          										<h5 className="mb-1"><a href="javascript:void(0);">James Hong </a></h5>
          										<p className="text-xs">@James Hong324</p>
          									</div>
          									<div className="row g-1">
          										<div className="col-sm-4">
          											<div className="rounded bg-white text-center py-1">
          												<h4 className="mb-1">89K</h4>
          												<p className="text-xs">Followers</p>
          											</div>
          										</div>
          										<div className="col-sm-4">
          											<div className="rounded bg-white text-center py-1">
          												<h4 className="mb-1">45</h4>
          												<p className="text-xs">Follows</p>
          											</div>
          										</div>
          										<div className="col-sm-4">
          											<div className="rounded bg-white text-center py-1">
          												<h4 className="mb-1">45</h4>
          												<p className="text-xs">Post</p>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="mb-4">
          									<a href="javascript:void(0);" className="inline-flex items-center justify-center w-full btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Create Post</a>
          								</div>
          								<div className="pb-2 mb-4 border-b files-list">
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center justify-between active">
          										<span><i className="me-2 ti ti-brand-feedly"></i>All Feeds</span>
          										<span className="badge badge-danger badge-xs rounded-pill">56</span>
          									</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-mood-search"></i>Explore</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-mail-check"></i>Messages</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-list"></i>Lists</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-bookmark"></i>Bookmark</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-coffee"></i>Marketplace</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center justify-between">
          										<span><i className="me-2 ti ti-file-text"></i>Files</span>
          										<span className="badge badge-info badge-xs rounded-pill">14</span>
          									</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-music"></i>Media</a>
          									<a href="javscript:void(0);" className="p-2 font-medium flex items-center"><i className="me-2 ti ti-user-share"></i>Profile</a>
          								</div>
          								<div>
          									<div className="mb-2">
          										<h5>Pages You Liked</h5>
          									</div>
          									<div>
          										<a href="javscript:void(0);" className="py-1 mb-2 font-medium flex items-center justify-between text-gray-900">
          											<span className="inline-flex items-center">
          												<img src="/assets/img/icons/liked-page-01.svg" className="me-2" alt="Img" />Dribble
          											</span>
          											<span className="btn btn-icon btn-sm"><i className="ti ti-thumb-down"></i></span>
          										</a>
          										<a href="javscript:void(0);" className="py-1 mb-2 font-medium flex items-center justify-between text-gray-900">
          											<span className="inline-flex items-center">
          												<img src="/assets/img/icons/liked-page-02.svg" className="me-2" alt="Img" />UI/UX Designs
          											</span>
          											<span className="btn btn-icon btn-sm"><i className="ti ti-thumb-down"></i></span>
          										</a>
          										<a href="javscript:void(0);" className="py-1 font-medium flex items-center justify-between text-gray-900">
          											<span className="inline-flex items-center">
          												<img src="/assets/img/icons/liked-page-03.svg" className="me-2" alt="Img" />Figma Update
          											</span>
          											<span className="btn btn-icon btn-sm"><i className="ti ti-thumb-down"></i></span>
          										</a>
          										<div>
          											<div className="more-menu-3">
          												<a href="javscript:void(0);" className="py-1 mb-2 font-medium flex items-center justify-between text-gray-900">
          													<span className="inline-flex items-center">
          														<img src="/assets/img/icons/liked-page-04.svg" className="me-2" alt="Img" />I Am Techie
          													</span>
          													<span className="btn btn-icon btn-sm"><i className="ti ti-thumb-down"></i></span>
          												</a>
          											</div>
          											<div className="mt-2 view-all">
          												<a href="javascript:void(0);" className="font-medium viewall-button-3"><span>Show More</span><i className="ms-2 text-xs fa fa-chevron-down"></i></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div>
          							<div className="card">
          								<div className="card-body">
          									<form action="social-feed.html">
          										<div className="mb-3">
          											<label className="text-base form-label">Create Post</label>
          											<div className="relative">
          												<textarea className="form-control post-textarea" rows="3" placeholder="What's on your mind?"></textarea>
          												<span className="avatar avatar-lg avatar-rounded text-area-avatar">
          													<img src="/assets/img/users/user-11.jpg" alt="Img" />
          												</span>
          											</div>
          										</div>
          										<div className="flex-wrap flex items-center justify-between row-gap-3">
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-photo"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-link"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-paperclip"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-video"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-hash"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-map-pin-heart"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-mood-smile"></i></a>
          											</div>
          											<div className="flex items-center">
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-refresh"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-trash"></i></a>
          												<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-base ti ti-world"></i></a>
          												<button type="submit" className="ms-2 inline-flex items-center btn btn-primary"><i className="me-2 text-base ti ti-circle-plus"></i>Share Post</button>
          											</div>
          										</div>
          									</form>
          								</div>
          							</div>
          							<div className="card">
          								<div className="card-body">
          									<div className="mb-3 flex items-center">
          										<h5 className="me-2">Popular Channels</h5>
          										<div className="owl-nav custom-nav nav-control"></div>
          									</div>
          									<div className="channels-slider owl-carousel">
          										<a href="javascript:void(0);">
          											<img src="/assets/img/icons/channel-01.svg" alt="Img" />
          										</a>
          										<a href="javascript:void(0);">
          											<img src="/assets/img/icons/channel-02.svg" alt="Img" />
          										</a>
          										<a href="javascript:void(0);">
          											<img src="/assets/img/icons/channel-03.svg" alt="Img" />
          										</a>
          										<a href="javascript:void(0);">
          											<img src="/assets/img/icons/channel-04.svg" alt="Img" />
          										</a>
          										<a href="javascript:void(0);">
          											<img src="/assets/img/icons/channel-05.svg" alt="Img" />
          										</a>
          										<a href="javascript:void(0);">
          											<img src="/assets/img/icons/channel-06.svg" alt="Img" />
          										</a>
          										<a href="javascript:void(0);">
          											<img src="/assets/img/icons/channel-07.svg" alt="Img" />
          										</a>
          										<a href="javascript:void(0);">
          											<img src="/assets/img/icons/channel-08.svg" alt="Img" />
          										</a>
          									</div>
          								</div>
          							</div>
          							<div className="card">
          								<div className="border-0 pb-0 card-header">
          									<div className="flex-wrap pb-3 flex items-center justify-between border-b row-gap-3">
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-lg avatar-rounded"><img src="/assets/img/users/user-03.jpg" alt="Img" /></a>
          											<div>
          												<h5 className="mb-1"><a href="javascript:void(0);">Richard Smith <i className="text-green-600 ti ti-circle-check-filled"></i></a></h5>
          												<p className="flex items-center">
          													<span className="text-blue-600">@richard442</span>
          													<i className="mx-2 ti ti-circle-filled fs-5"></i>
          													United Kingdom
          												</p>
          											</div>
          										</div>
          										<div className="flex items-center">
          											<p className="mb-0 text-gray-900">About 1 hr ago</p>
          											<div className="ms-3 me-1 dropdown">
          												<button className="border-0 p-0 flex items-center text-gray-900 btn btn-icon dropdown-toggle bg-transparent btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          													<i className="pe-1 ti ti-world"></i>
          												</button>
          												<ul className="dropdown-menu dropdown-menu-end">
          													<li>
          														<a className="dropdown-item" href="javascript:void(0);">Private</a>
          													</li>
          													<li>
          														<a className="dropdown-item" href="javascript:void(0);">Public</a>
          													</li>
          												</ul>
          											</div>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center show" data-bs-toggle="dropdown" aria-expanded="true">
          													<i className="ti ti-dots-vertical"></i>
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>Hide Post</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-report"></i>Report</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          													</li>
          												</ul>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="card-body">
          									<div className="mb-2">
          										<p className="font-medium text-gray-900">"Believe in yourself and all that you are. Know that there is 
          											something inside you that is greater than any obstacle. 
          											<a href="javascript:void(0);" className="text-blue-600 link-hover">#MotivationMonday</a>
          											<a href="javascript:void(0);" className="text-blue-600 link-hover">#Inspiration</a>
          											 🌟"
          										</p>
          									</div>
          									<div className="mb-2">
          										<img src="/assets/img/social/social-feed-01.jpg" className="rounded" alt="Img" />
          									</div>
          									<div className="mb-3 social-gallery-slider owl-carousel">
          										<a href="assets/img/social/gallery-big-01.jpg" data-fancybox="gallery" className="gallery-item">
          											<img src="/assets/img/social/gallery-01.jpg" className="rounded" alt="img" />
          											<span className="avatar avatar-md avatar-rounded"><i className="ti ti-eye"></i></span>
          										</a>
          										<a href="assets/img/social/gallery-big-02.jpg" data-fancybox="gallery" className="gallery-item">
          											<img src="/assets/img/social/gallery-02.jpg" className="rounded" alt="img" />
          											<span className="avatar avatar-md avatar-rounded"><i className="ti ti-eye"></i></span>
          										</a>
          										<a href="assets/img/social/gallery-big-03.jpg" data-fancybox="gallery" className="gallery-item">
          											<img src="/assets/img/social/gallery-03.jpg" className="rounded" alt="img" />
          											<span className="avatar avatar-md avatar-rounded"><i className="ti ti-eye"></i></span>
          										</a>
          										<a href="assets/img/social/gallery-big-04.jpg" data-fancybox="gallery" className="gallery-item">
          											<img src="/assets/img/social/gallery-04.jpg" className="rounded" alt="img" />
          											<span className="avatar avatar-md avatar-rounded"><i className="ti ti-eye"></i></span>
          										</a>	
          										<a href="assets/img/social/gallery-big-01.jpg" data-fancybox="gallery" className="gallery-item">
          											<img src="/assets/img/social/gallery-01.jpg" className="rounded" alt="img" />
          											<span className="avatar avatar-md avatar-rounded"><i className="ti ti-eye"></i></span>
          										</a>										
          									</div>
          									<div className="flex-wrap mb-3 flex items-center justify-between row-gap-3">
          										<div className="flex-wrap flex items-center row-gap-3">
          											<a href="javascript:void(0);" className="me-3 inline-flex items-center">
          												<i className="me-2 ti ti-heart"></i>340K Likes
          											</a>
          											<a href="javascript:void(0);" className="me-3 inline-flex items-center">
          												<i className="me-2 ti ti-message-dots"></i>45 Comments
          											</a>
          											<a href="javascript:void(0);" className="inline-flex items-center">
          												<i className="me-2 ti ti-share-3"></i>28 Share
          											</a>
          										</div>
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-red-600 ti ti-heart-filled"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-share"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-message-star"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-yellow-600 ti ti-bookmark-filled"></i></a>
          										</div>
          									</div>
          									<div className="flex items-start">
          										<a href="javascript:void(0);" className="me-2 flex-shrink-0 avatar avatar-rounded"><img src="/assets/img/users/user-11.jpg" alt="Img" /></a>
          										<input type="text" className="form-control" placeholder="Enter Comments" />
          									</div>
          								</div>
          							</div>
          							<div className="card">
          								<div className="border-0 pb-0 card-header">
          									<div className="flex-wrap pb-3 flex items-center justify-between border-b row-gap-3">
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-lg avatar-rounded"><img src="/assets/img/users/user-05.jpg" alt="Img" /></a>
          											<div>
          												<h5 className="mb-1"><a href="javascript:void(0);">Jason Heier <i className="text-green-600 ti ti-circle-check-filled"></i></a></h5>
          												<p className="flex items-center">
          													<span className="text-blue-600">@jason118</span>
          													<i className="mx-2 ti ti-circle-filled fs-5"></i>
          													United Kingdom
          												</p>
          											</div>
          										</div>
          										<div className="flex items-center">
          											<p className="mb-0 text-gray-900">About 1 hr ago</p>
          											<div className="ms-3 me-1 dropdown">
          												<button className="border-0 p-0 flex items-center text-gray-900 btn btn-icon dropdown-toggle bg-transparent btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          													<i className="pe-1 ti ti-world"></i>
          												</button>
          												<ul className="dropdown-menu dropdown-menu-end">
          													<li>
          														<a className="dropdown-item" href="javascript:void(0);">Private</a>
          													</li>
          													<li>
          														<a className="dropdown-item" href="javascript:void(0);">Public</a>
          													</li>
          												</ul>
          											</div>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center show" data-bs-toggle="dropdown" aria-expanded="true">
          													<i className="ti ti-dots-vertical"></i>
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>Hide Post</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-report"></i>Report</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          													</li>
          												</ul>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="card-body">
          									<div className="mb-2">
          										<p className="font-medium text-gray-900">
          											Drinking water boosts skin health and beauty. Stay hydrated! 
          											<a href="javascript:void(0);" className="text-blue-600 link-hover">#HealthTips </a>
          											<a href="javascript:void(0);" className="text-blue-600 link-hover"> #Wellness</a>
          											 💧
          										</p>
          									</div>
          									<div className="mb-3 card shadow-none">
          										<div className="rounded-none card-img card-img-hover">
          											<a href="javascript:void(0);" className="rounded-top"><img src="/assets/img/social/social-feed-02.jpg" className="rounded-top" alt="Img" /></a>
          										</div>
          										<div className="p-2 card-body">
          											<h6 className="mb-1 truncate"><a href="javascript:void(0);">Drinking water boosts skin health and beauty. Stay hydrated!💧</a></h6>
          											<a href="javascript:void(0);">Health.com</a>
          										</div>
          									</div>
          									<div className="flex-wrap flex items-center justify-between row-gap-3">
          										<div className="flex-wrap flex items-center row-gap-3">
          											<a href="javascript:void(0);" className="me-3 inline-flex items-center">
          												<i className="me-2 ti ti-heart"></i>340K Likes
          											</a>
          											<a href="javascript:void(0);" className="me-3 inline-flex items-center">
          												<i className="me-2 ti ti-message-dots"></i>45 Comments
          											</a>
          											<a href="javascript:void(0);" className="inline-flex items-center">
          												<i className="me-2 ti ti-share-3"></i>28 Share
          											</a>
          										</div>
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-heart"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-share"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-message-star"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-bookmark"></i></a>
          										</div>
          									</div>
          								</div>
          							</div>
          							<div className="card">
          								<div className="border-0 pb-0 card-header">
          									<div className="flex-wrap pb-3 flex items-center justify-between border-b row-gap-3">
          										<div className="flex items-center">
          											<span className="flex-shrink-0 me-2 avatar avatar-lg avatar-rounded"><img src="/assets/img/users/user-04.jpg" alt="Img" /></span>
          											<div>
          												<h5 className="mb-1"><a href="javascript:void(0);">Sophie Headrick <i className="text-green-600 ti ti-circle-check-filled"></i></a></h5>
          												<p className="flex items-center">
          													<span className="text-blue-600">@sophie241</span>
          													<i className="mx-2 ti ti-circle-filled fs-5"></i>
          													United Kingdom
          												</p>
          											</div>
          										</div>
          										<div className="flex items-center">
          											<p className="mb-0 text-gray-900">About 1 hr ago</p>
          											<div className="ms-3 me-1 dropdown">
          												<button className="border-0 p-0 flex items-center text-gray-900 btn btn-icon dropdown-toggle bg-transparent btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          													<i className="pe-1 ti ti-world"></i>
          												</button>
          												<ul className="dropdown-menu dropdown-menu-end">
          													<li>
          														<a className="dropdown-item" href="javascript:void(0);">Private</a>
          													</li>
          													<li>
          														<a className="dropdown-item" href="javascript:void(0);">Public</a>
          													</li>
          												</ul>
          											</div>
          											<div className="dropdown">
          												<a href="javascript:void(0);" className="inline-flex items-center show" data-bs-toggle="dropdown" aria-expanded="true">
          													<i className="ti ti-dots-vertical"></i>
          												</a>
          												<ul className="p-3 dropdown-menu dropdown-menu-end">
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-edit"></i>Edit</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-eye"></i>Hide Post</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-report"></i>Report</a>
          													</li>
          													<li>
          														<a href="javascript:void(0);" className="rounded-sm dropdown-item"><i className="me-2 ti ti-trash-x"></i>Delete</a>
          													</li>
          												</ul>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="card-body">
          									<div className="mb-2">
          										<p className="font-medium text-gray-900">
          											Excited to announce the launch of our new product! Get yours now and enjoy a special discount. 
          											<a href="javascript:void(0);" className="text-blue-600 link-hover">#NewRelease </a>
          											<a href="javascript:void(0);" className="text-blue-600 link-hover">  #Innovation</a>
          											 🎉
          										</p>
          									</div>
          									<div className="mb-2">
          										<img src="/assets/img/social/social-feed-03.jpg" className="rounded" alt="Img" />
          									</div>
          									<div className="flex-wrap mb-3 flex items-center justify-between row-gap-3">
          										<div className="flex-wrap flex items-center row-gap-3">
          											<a href="javascript:void(0);" className="me-3 inline-flex items-center">
          												<i className="me-2 ti ti-heart"></i>340K Likes
          											</a>
          											<a href="javascript:void(0);" className="me-3 inline-flex items-center">
          												<i className="me-2 ti ti-message-dots"></i>45 Comments
          											</a>
          											<a href="javascript:void(0);" className="inline-flex items-center">
          												<i className="me-2 ti ti-share-3"></i>28 Share
          											</a>
          										</div>
          										<div className="flex items-center">
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-red-600 ti ti-heart-filled"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-share"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="ti ti-message-star"></i></a>
          											<a href="javascript:void(0);" className="rounded-full btn btn-icon btn-sm"><i className="text-yellow-600 ti ti-bookmark-filled"></i></a>
          										</div>
          									</div>
          									<div className="mb-3 flex items-start">
          										<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-02.jpg" alt="Img" />
          										</a>
          										<div className="rounded p-2 bg-gray-100 flex-1">
          											<div className="mb-1 flex items-center">
          												<h5><a href="javascript:void(0);">Frank Hoffman</a></h5>
          												<span className="ms-2">12:45 PM</span>
          											</div>
          											<p className="mb-1">Congratulations on the launch! I've been eagerly waiting for this 
          												product, and the special discount makes it even more exciting.
          											</p>
          											<a href="javascript:void(0);" className="inline-flex items-center"><i className="me-2 ti ti-share-3"></i>Reply</a>
          										</div>
          									</div>
          									<div className="mb-3 ms-4 ps-2 flex items-start">
          										<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          										</a>
          										<div className="rounded p-2 bg-gray-100 flex-1">
          											<div className="mb-1 flex items-center">
          												<h5><a href="javascript:void(0);">Sophie Headrick</a></h5>
          												<span className="ms-2">12:45 PM</span>
          											</div>
          											<p className="mb-1">
          												Thank you so much for your enthusiasm and support!
          											</p>
          											<a href="javascript:void(0);" className="inline-flex items-center"><i className="me-2 ti ti-share-3"></i>Reply</a>
          										</div>
          									</div>
          									<div className="mb-3 flex items-start">
          										<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          											<img src="/assets/img/profiles/avatar-04.jpg" alt="Img" />
          										</a>
          										<div className="rounded p-2 bg-gray-100 flex-1">
          											<div className="mb-1 flex items-center">
          												<h5><a href="javascript:void(0);">Samuel Butler</a></h5>
          												<span className="ms-2">12:40 PM</span>
          											</div>
          											<p className="mb-1">
          												So thrilled to see this product finally launched! I've heard 
          												amazing things about it and am excited to see how it lives up to the hype.
          											</p>
          											<a href="javascript:void(0);" className="inline-flex items-center"><i className="me-2 ti ti-share-3"></i>Reply</a>
          										</div>
          									</div>
          									<div>
          										<div className="more-menu">
          											<div className="mb-3 flex items-start">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          													<img src="/assets/img/profiles/avatar-05.jpg" alt="Img" />
          												</a>
          												<div className="rounded p-2 bg-gray-100 flex-1">
          													<div className="mb-1 flex items-center">
          														<h5><a href="javascript:void(0);">Samuel Butler</a></h5>
          														<span className="ms-2">12:40 PM</span>
          													</div>
          													<p className="mb-1">
          														So thrilled to see this product finally launched! I've heard 
          														amazing things about it and am excited to see how it lives up to the hype.
          													</p>
          													<a href="javascript:void(0);" className="inline-flex items-center"><i className="me-2 ti ti-share-3"></i>Reply</a>
          												</div>
          											</div>
          											<div className="mb-3 flex items-start">
          												<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          													<img src="/assets/img/profiles/avatar-06.jpg" alt="Img" />
          												</a>
          												<div className="rounded p-2 bg-gray-100 flex-1">
          													<div className="mb-1 flex items-center">
          														<h5><a href="javascript:void(0);">Samuel Butler</a></h5>
          														<span className="ms-2">12:40 PM</span>
          													</div>
          													<p className="mb-1">
          														So thrilled to see this product finally launched! I've heard 
          														amazing things about it and am excited to see how it lives up to the hype.
          													</p>
          													<a href="javascript:void(0);" className="inline-flex items-center"><i className="me-2 ti ti-share-3"></i>Reply</a>
          												</div>
          											</div>
          										</div>
          										<div className="text-center mb-3 view-all">
          											<a href="javascript:void(0);" className="text-primary font-medium viewall-button"><span>View All 200 Comments</span><i className="ms-2 text-xs fa fa-chevron-down"></i></a>
          										</div>
          									</div>
          									<div className="flex items-start">
          										<span className="me-2 flex-shrink-0 avatar avatar-rounded"><img src="/assets/img/users/user-11.jpg" alt="Img" /></span>
          										<input type="text" className="form-control" placeholder="Enter Comments" />
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-3 theiaStickySidebar">
          						<div className="card">
          							<div className="card-body">
          								<h5 className="mb-3">Peoples</h5>
          								<ul className="border p-2 rounded mb-3 flex nav nav-pills" id="pills-tab" role="tablist">
          									<li className="flex-1 nav-item" role="presentation">
          										<button className="w-full nav-link btn active" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-selected="true">
          											General
          										</button>
          									</li>
          									<li className="flex-1 nav-item" role="presentation">
          										<button className="w-full nav-link btn" data-bs-toggle="pill" data-bs-target="#pills-profile" type="button" role="tab" aria-selected="false">
          											Primary
          										</button>
          									</li>
          								</ul>
          								<div className="tab-content">
          									<div className="tab-pane fade show active" id="pills-home" role="tabpanel">
          										<div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/profiles/avatar-29.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Anthony Lewis</a>
          															<i className="ms-1 text-green-600 ti ti-circle-check-filled"></i>
          														</h6>
          														<span className="text-xs block">United States</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-01.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Harvey Smith</a>
          														</h6>
          														<span className="text-xs block">Ukrain</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-33.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Stephan Peralt</a>
          														</h6>
          														<span className="text-xs block">Isreal</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-34.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Doglas Martini</a>
          														</h6>
          														<span className="text-xs block">Belgium</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-09.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Brian Villalobos</a>
          															<i className="ms-1 text-green-600 ti ti-circle-check-filled"></i>
          														</h6>
          														<span className="text-xs block">United Kingdom</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-02.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Linda Ray</a>
          														</h6>
          														<span className="text-xs block">Argentina</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          										</div>
          										<div>
          											<a href="javascript:void(0);" className="border w-full btn btn-outline-light">View All <i className="ms-2 ti ti-arrow-right"></i></a>
          										</div>
          									</div>
          									<div className="tab-pane fade" id="pills-profile" role="tabpanel">
          										<div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/profiles/avatar-11.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Anthony Lewis</a>
          															<i className="ms-1 text-green-600 ti ti-circle-check-filled"></i>
          														</h6>
          														<span className="text-xs block">United States</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-12.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Harvey Smith</a>
          														</h6>
          														<span className="text-xs block">Ukrain</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-13.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Stephan Peralt</a>
          														</h6>
          														<span className="text-xs block">Isreal</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-14.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Doglas Martini</a>
          														</h6>
          														<span className="text-xs block">Belgium</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-15.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Brian Villalobos</a>
          															<i className="ms-1 text-green-600 ti ti-circle-check-filled"></i>
          														</h6>
          														<span className="text-xs block">United Kingdom</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          											<div className="mb-3 flex items-center justify-between">
          												<div className="flex items-center">
          													<a href="javascript:void(0);" className="flex-shrink-0 me-2 avatar avatar-rounded">
          														<img src="/assets/img/users/user-16.jpg" alt="Img" />
          													</a>
          													<div>
          														<h6 className="mb-1 font-medium inline-flex items-center">
          															<a href="javascript:void(0);">Linda Ray</a>
          														</h6>
          														<span className="text-xs block">Argentina</span>
          													</div>
          												</div>
          												<a href="javascript:void(0);" className="btn btn-sm btn-icon"><i className="ti ti-user-x"></i></a>
          											</div>
          										</div>
          										<div>
          											<a href="javascript:void(0);" className="border w-full btn btn-outline-light">View All <i className="ms-2 ti ti-arrow-right"></i></a>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body">
          								<h5 className="mb-3">Saved Feeds</h5>
          								<div className="rounded p-2 mb-2 bg-light-500">
          									<div className="mb-1 flex items-center justify-between">
          										<a href="javascript:void(0);" className="flex items-center">
          											<span><img src="/assets/img/icons/feeds-01.svg" className="me-2" alt="Img" /></span>
          											<p className="text-xs font-medium">World Health</p>
          										</a>
          										<a href="javascript:void(0);"><i className="text-yellow-600 ti ti-bookmark-filled"></i></a>
          									</div>
          									<p className="font-medium text-gray-900"><a href="javascript:void(0);">Retail investor party continues even as</a></p>
          								</div>
          								<div className="rounded p-2 mb-2 bg-light-500">
          									<div className="mb-1 flex items-center justify-between">
          										<a href="javascript:void(0);" className="flex items-center">
          											<span><img src="/assets/img/icons/feeds-02.svg" className="me-2" alt="Img" /></span>
          											<p className="text-xs font-medium">T3 Tech</p>
          										</a>
          										<a href="javascript:void(0);"><i className="text-yellow-600 ti ti-bookmark-filled"></i></a>
          									</div>
          									<p className="font-medium text-gray-900"><a href="javascript:void(0);">Ipad Air (2020) vs Samsung Galaxy Tab</a></p>
          								</div>
          								<div className="rounded p-2 mb-2 bg-light-500">
          									<div className="mb-1 flex items-center justify-between">
          										<a href="javascript:void(0);" className="flex items-center">
          											<span><img src="/assets/img/icons/feeds-03.svg" className="me-2" alt="Img" /></span>
          											<p className="text-xs font-medium">Fstoppers</p>
          										</a>
          										<a href="javascript:void(0);"><i className="text-yellow-600 ti ti-bookmark-filled"></i></a>
          									</div>
          									<p className="font-medium text-gray-900"><a href="javascript:void(0);">Beyond capital gains tax! Top 50 stock</a></p>
          								</div>
          								<div className="rounded p-2 bg-light-500">
          									<div className="mb-1 flex items-center justify-between">
          										<a href="javascript:void(0);" className="flex items-center">
          											<span><img src="/assets/img/icons/feeds-04.svg" className="me-2" alt="Img" /></span>
          											<p className="text-xs font-medium">Evernote</p>
          										</a>
          										<a href="javascript:void(0);"><i className="text-yellow-600 ti ti-bookmark-filled"></i></a>
          									</div>
          									<p className="font-medium text-gray-900"><a href="javascript:void(0);">Sony Just Destroyed the Competition</a></p>
          								</div>
          								<div className="mt-3">
          									<a href="javascript:void(0);" className="border w-full btn btn-outline-light">View All <i className="ms-2 ti ti-arrow-right"></i></a>
          								</div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body">
          								<h5 className="mb-3">Trending Hastags</h5>
          								<div className="flex-wrap flex items-center gap-1">
          									<a href="javascript:void(0);" className="text-blue-600 inline-flex link-hover">#HealthTips</a>
          									<a href="javascript:void(0);" className="text-blue-600 inline-flex link-hover">#Wellness</a>
          									<a href="javascript:void(0);" className="text-blue-600 inline-flex link-hover">#Motivation</a>
          									<a href="javascript:void(0);" className="text-blue-600 inline-flex link-hover">#Inspiration </a>
          								</div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body">
          								<div className="mb-3 card-img card-img-hover">
          									<a href="javascript:void(0);" className="rounded"><img src="/assets/img/social/social-feed-04.jpg" className="rounded" alt="Img" /></a>
          								</div>
          								<h6 className="text-center"><a href="javascript:void(0);">Enjoy Unlimited Access on a small price monthly.</a></h6>
          								<div className="mt-3">
          									<a href="javascript:void(0);" className="border w-full btn btn-outline-light">Upgrade Now <i className="ms-2 ti ti-arrow-right"></i></a>
          								</div>
          							</div>
          						</div>
          						<div className="flex-wrap mb-4 flex items-center justify-center template-more-links">
          							<a href="javascript:void(0);" className="inline-flex">About</a>
          							<a href="javascript:void(0);" className="inline-flex">Privacy</a>
          							<a href="javascript:void(0);" className="inline-flex">Terms</a>
          							<a href="javascript:void(0);" className="inline-flex">Help</a>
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
      </div>
    </MainWrapper>
  );
}
