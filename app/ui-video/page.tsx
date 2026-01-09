import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiVideoPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="page-header">
          					<div className="page-title">
          						<h3>Video</h3>
          					</div>
          				</div>
          				<div className="row">
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<h5 className="card-title">Responsive embed video 21:9</h5>
          								<p className="sub-header">Use class <code>.ratio-21x9</code></p>
          							</div>
          							<div className="card-body">
          								<div className="ratio ratio-21x9">
          									<iframe
          										src="https://www.youtube.com/embed/6bzTrChjEdc?autohide=0&showinfo=0&controls=0"></iframe>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<h5 className="card-title">Responsive embed video 16:9</h5>
          								<p className="sub-header">Use class <code>.ratio-16x9</code></p>
          							</div>
          							<div className="card-body">
          								<div className="ratio ratio-16x9">
          									<iframe src="https://www.youtube.com/embed/6bzTrChjEdc?ecver=1"></iframe>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<h5 className="card-title">Responsive embed video 4:3</h5>
          								<p className="sub-header">Use class <code>.ratio-4x3</code></p>
          							</div>
          							<div className="card-body">
          								<div className="ratio ratio-4x3">
          									<iframe src="https://www.youtube.com/embed/6bzTrChjEdc?ecver=1"></iframe>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<h5 className="card-title">Responsive embed video 1:1</h5>
          								<p className="sub-header">Use class <code>.ratio-1x1</code></p>
          							</div>
          							<div className="card-body">
          								<div className="ratio ratio-1x1">
          									<iframe src="https://www.youtube.com/embed/6bzTrChjEdc?ecver=1"></iframe>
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
