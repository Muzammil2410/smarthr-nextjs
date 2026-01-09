import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ChartFlotPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				
          				<div className="page-header">
          					<div className="row">
          						<div className="col-sm-12">
          							<h3 className="page-title">Flot Chart</h3>
          							<ul className="breadcrumb">
          								<li className="breadcrumb-item"><a href="/dashboard">Dashboard</a></li>
          								<li className="breadcrumb-item active">Flot Charts</li>
          							</ul>
          						</div>
          					</div>
          				</div>
          
          				
          
          
          				<div className="row">
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Bar Chart</div>
          							</div>
          							<div className="card-body chart-set">
          								<div className="h-250" id="flotBar1"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Bar Chart</div>
          							</div>
          							<div className="card-body chart-set">
          								<div className="h-250" id="flotBar2"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Line Chart</div>
          							</div>
          							<div className="card-body chart-set">
          								<div className="h-250" id="flotLine1"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Line ChartPOints</div>
          							</div>
          							<div className="card-body chart-set">
          								<div className="h-250" id="flotLine2"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Area Chart</div>
          							</div>
          							<div className="card-body chart-set">
          								<div className="h-250" id="flotArea1"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Area Chart Points</div>
          							</div>
          							<div className="card-body chart-set">
          								<div className="h-250" id="flotArea2"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Pie Chart</div>
          							</div>
          							<div className="card-body chart-set">
          								<div className="h-250" id="flotPie1"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Donut Chart</div>
          							</div>
          							<div className="card-body chart-set">
          								<div className="h-250" id="flotPie2"></div>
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
