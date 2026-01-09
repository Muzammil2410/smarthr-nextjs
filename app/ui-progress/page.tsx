import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiProgressPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="page-header">
          					<div className="page-title">
          						<h3>Progress Bar</h3>
          					</div>
          				</div>
          				<div className="row">
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Basic Progress</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress" role="progressbar" aria-label="Basic example"
          									aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar" style="width: 0%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-label="Basic example"
          									aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar" style="width: 25%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-label="Basic example"
          									aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar" style="width: 50%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-label="Basic example"
          									aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar" style="width: 75%"></div>
          								</div>
          								<div className="mb-0 progress" role="progressbar" aria-label="Basic example"
          									aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar" style="width: 100%"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Colored Progress</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="20" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-secondary progress-bar" style="width: 20%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="40" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-yellow-600 progress-bar" style="width: 40%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="60" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-blue-600 progress-bar" style="width: 60%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="80" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-green-600 progress-bar" style="width: 80%"></div>
          								</div>
          								<div className="progress" role="progressbar" aria-valuenow="100" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-red-600 progress-bar" style="width: 100%"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Striped Progress</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="10" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="progress-bar progress-bar-striped" style="width: 10%">
          									</div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="25" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-secondary progress-bar progress-bar-striped" style="width: 25%">
          									</div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="50" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-green-600 progress-bar progress-bar-striped" style="width: 50%">
          									</div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="75" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-blue-600 progress-bar progress-bar-striped" style="width: 75%">
          									</div>
          								</div>
          								<div className="progress" role="progressbar" aria-valuenow="100" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-yellow-600 progress-bar progress-bar-striped" style="width: 100%"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Progress Height</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress progress-xs" role="progressbar" aria-valuenow="10"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-primary progress-bar" style="width: 10%">
          									</div>
          								</div>
          								<div className="mb-3 progress progress-sm" role="progressbar" aria-valuenow="25"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-primary progress-bar" style="width: 25%">
          									</div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="50" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-primary progress-bar" style="width: 50%">
          									</div>
          								</div>
          								<div className="mb-3 progress progress-lg" role="progressbar" aria-valuenow="75"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-primary progress-bar" style="width: 75%">
          									</div>
          								</div>
          								<div className="progress progress-xl" role="progressbar" aria-valuenow="100"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-primary progress-bar" style="width: 100%"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Progress With Labels</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="10" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="progress-bar" style="width: 10%;">10%</div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="20" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-secondary progress-bar" style="width: 20%;">20%</div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="40" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-green-600 progress-bar" style="width: 40%;">40%</div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="60" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-blue-600 progress-bar" style="width: 60%;">60%</div>
          								</div>
          								<div className="mb-0 progress" role="progressbar" aria-valuenow="80" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-yellow-600 progress-bar" style="width: 80%;">80%</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Multiple bars With Sizes</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress-stacked progress-xs">
          									<div className="progress-bar" role="progressbar" style="width: 5%" aria-valuenow="5"
          										aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="bg-secondary progress-bar" role="progressbar" style="width: 10%"
          										aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="bg-green-600 progress-bar" role="progressbar" style="width: 15%"
          										aria-valuenow="15" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="mb-3 progress-stacked progress-sm">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 10%"
          										aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="bg-blue-600 progress-bar" role="progressbar" style="width: 15%"
          										aria-valuenow="15" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="bg-red-600 progress-bar" role="progressbar" style="width: 20%"
          										aria-valuenow="20" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="mb-3 progress-stacked">
          									<div className="bg-blue-600 progress-bar" role="progressbar" style="width: 15%"
          										aria-valuenow="15" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="bg-green-600 progress-bar" role="progressbar" style="width: 20%"
          										aria-valuenow="20" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="progress-bar" role="progressbar" style="width: 25%" aria-valuenow="25"
          										aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="mb-3 progress-stacked progress-lg">
          									<div className="progress-bar bg-purple" role="progressbar" style="width: 20%"
          										aria-valuenow="20" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="progress-bar bg-teal" role="progressbar" style="width: 25%"
          										aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="progress-bar bg-orange" role="progressbar" style="width: 30%"
          										aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="mb-0 progress-stacked progress-xl">
          									<div className="bg-green-600 progress-bar" role="progressbar" style="width: 25%"
          										aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="bg-red-600 progress-bar" role="progressbar" style="width: 30%"
          										aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="width: 35%"
          										aria-valuenow="35" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Animated Stripped Progress</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="10" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="progress-bar progress-bar-striped progress-bar-animated"
          										style="width: 10%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="20" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-secondary progress-bar progress-bar-striped progress-bar-animated"
          										style="width: 20%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="40" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-green-600 progress-bar progress-bar-striped progress-bar-animated"
          										style="width: 40%"></div>
          								</div>
          								<div className="mb-3 progress" role="progressbar" aria-valuenow="60" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-blue-600 progress-bar progress-bar-striped progress-bar-animated"
          										style="width: 60%"></div>
          								</div>
          								<div className="progress" role="progressbar" aria-valuenow="80" aria-valuemin="0"
          									aria-valuemax="100">
          									<div className="bg-yellow-600 progress-bar progress-bar-striped progress-bar-animated"
          										style="width: 80%"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Gradient Progress</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress progress-animate" role="progressbar" aria-valuenow="10"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-primary-gradient" style="width: 10%"></div>
          								</div>
          								<div className="mb-3 progress progress-animate" role="progressbar" aria-valuenow="20"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-secondary-gradient" style="width: 20%"></div>
          								</div>
          								<div className="mb-3 progress progress-animate" role="progressbar" aria-valuenow="40"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-success-gradient" style="width: 40%"></div>
          								</div>
          								<div className="mb-3 progress progress-animate" role="progressbar" aria-valuenow="60"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-info-gradient" style="width: 60%"></div>
          								</div>
          								<div className="progress progress-animate" role="progressbar" aria-valuenow="80"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-warning-gradient" style="width: 80%"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Progress Vertical</h5>
          							</div>
          							<div className="card-body">
          								<div className="progress progress-vertical progress-xs">
          									<div className="progress-bar" role="progressbar" style="height: 10%" aria-valuenow="10"
          										aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="progress progress-vertical progress-sm">
          									<div className="bg-green-600 progress-bar" role="progressbar" style="height: 25%"
          										aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="progress progress-vertical">
          									<div className="bg-blue-600 progress-bar" role="progressbar" style="height: 50%"
          										aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="progress progress-vertical progress-lg">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="height: 75%"
          										aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="progress progress-vertical progress-xl">
          									<div className="bg-red-600 progress-bar" role="progressbar" style="height: 90%"
          										aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Progress Vertical Bottom</h5>
          							</div>
          							<div className="card-body">
          								<div className="progress progress-vertical-bottom progress-xs">
          									<div className="progress-bar" role="progressbar" style="height: 10%" aria-valuenow="10"
          										aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="progress progress-vertical-bottom progress-sm">
          									<div className="bg-green-600 progress-bar" role="progressbar" style="height: 25%"
          										aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="progress progress-vertical-bottom">
          									<div className="bg-blue-600 progress-bar" role="progressbar" style="height: 50%"
          										aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="progress progress-vertical-bottom progress-lg">
          									<div className="bg-yellow-600 progress-bar" role="progressbar" style="height: 75%"
          										aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          								<div className="progress progress-vertical-bottom progress-xl">
          									<div className="bg-red-600 progress-bar" role="progressbar" style="height: 90%"
          										aria-valuenow="10" aria-valuemin="0" aria-valuemax="100"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Custom Progress 1</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-5 progress progress-sm progress-custom progress-animate"
          									role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar" style="width: 50%">
          										<div className="progress-bar-value">50%</div>
          									</div>
          								</div>
          								<div className="mb-5 progress progress-sm progress-custom progress-animate"
          									role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-secondary progress-bar" style="width: 60%">
          										<div className="bg-secondary progress-bar-value">60%</div>
          									</div>
          								</div>
          								<div className="progress progress-sm progress-custom progress-animate" role="progressbar"
          									aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-green-600 progress-bar" style="width: 70%">
          										<div className="bg-green-600 progress-bar-value">70%</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Custom Progress 2</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-4 progress progress-sm" role="progressbar" aria-valuenow="50"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-primary progress-item-1"></div>
          									<div className="progress-item-2"></div>
          									<div className="progress-item-3"></div>
          									<div className="progress-bar" style="width: 50%"></div>
          								</div>
          								<div className="mb-4 progress progress-sm" role="progressbar" aria-valuenow="60"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-secondary progress-item-1"></div>
          									<div className="bg-secondary progress-item-2"></div>
          									<div className="progress-item-3"></div>
          									<div className="bg-secondary progress-bar" style="width: 60%"></div>
          								</div>
          								<div className="mb-4 progress progress-sm" role="progressbar" aria-valuenow="70"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-green-600 progress-item-1"></div>
          									<div className="bg-green-600 progress-item-2"></div>
          									<div className="progress-item-3"></div>
          									<div className="bg-green-600 progress-bar" style="width: 70%"></div>
          								</div>
          								<div className="mb-4 progress progress-sm" role="progressbar" aria-valuenow="80"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-blue-600 progress-item-1"></div>
          									<div className="bg-blue-600 progress-item-2"></div>
          									<div className="bg-blue-600 progress-item-3"></div>
          									<div className="bg-blue-600 progress-bar" style="width: 80%"></div>
          								</div>
          								<div className="progress progress-sm" role="progressbar" aria-valuenow="90"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-yellow-600 progress-item-1"></div>
          									<div className="bg-yellow-600 progress-item-2"></div>
          									<div className="bg-yellow-600 progress-item-3"></div>
          									<div className="bg-yellow-600 progress-bar" style="width: 90%"></div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Custom Progress 3</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-5 progress progress-lg custom-progress-3 progress-animate"
          									role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar" style="width: 50%">
          										<div className="progress-bar-value">50%</div>
          									</div>
          								</div>
          								<div className="mb-5 progress progress-lg custom-progress-3 progress-animate"
          									role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-secondary progress-bar" style="width: 60%">
          										<div className="progress-bar-value secondary">60%</div>
          									</div>
          								</div>
          								<div className="mb-5 progress progress-lg custom-progress-3 progress-animate"
          									role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-green-600 progress-bar" style="width: 70%">
          										<div className="progress-bar-value success">70%</div>
          									</div>
          								</div>
          								<div className="progress progress-lg custom-progress-3 progress-animate" role="progressbar"
          									aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-red-600 progress-bar" style="width: 80%">
          										<div className="progress-bar-value danger">80%</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Custom Progress 4</h5>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress progress-xl progress-animate custom-progress-4"
          									role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-primary progress-bar" style="width: 10%"></div>
          									<div className="progress-bar-label">10%</div>
          								</div>
          								<div className="mb-3 progress progress-xl progress-animate custom-progress-4 secondary"
          									role="progressbar" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-secondary progress-bar" style="width: 20%"></div>
          									<div className="progress-bar-label">20%</div>
          								</div>
          								<div className="mb-3 progress progress-xl progress-animate custom-progress-4 success"
          									role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-green-600 progress-bar" style="width: 40%"></div>
          									<div className="progress-bar-label">40%</div>
          								</div>
          								<div className="mb-3 progress progress-xl progress-animate custom-progress-4 info"
          									role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-blue-600 progress-bar" style="width: 60%"></div>
          									<div className="progress-bar-label">60%</div>
          								</div>
          								<div className="mb-3 progress progress-xl progress-animate custom-progress-4 warning"
          									role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-yellow-600 progress-bar" style="width: 80%"></div>
          									<div className="progress-bar-label">80%</div>
          								</div>
          								<div className="progress progress-xl progress-animate custom-progress-4 danger"
          									role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100">
          									<div className="bg-red-600 progress-bar" style="width: 90%"></div>
          									<div className="progress-bar-label">90%</div>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Custom Progress 5
          								</div>
          							</div>
          							<div className="card-body">
          								<h6 className="mb-2 font-semibold">Project Dependencies</h6>
          								<div className="mb-5 progress-stacked progress-xl">
          									<div className="progress-bar" role="progressbar" style="width: 25%" aria-valuenow="25"
          										aria-valuemin="0" aria-valuemax="100">25%</div>
          									<div className="bg-secondary progress-bar" role="progressbar" style="width: 35%"
          										aria-valuenow="35" aria-valuemin="0" aria-valuemax="100">35%</div>
          									<div className="bg-red-600 progress-bar" role="progressbar" style="width: 40%"
          										aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">40%</div>
          								</div>
          								<div className="justify-center row">
          									<div className="col-xl-5">
          										<div className="border p-3">
          											<p className="mb-0 text-xs font-semibold text-gray-500">Html<span
          													className="text-xs font-normal float-end">25%</span></p>
          											<div className="mb-4 progress progress-xs progress-animate" role="progressbar"
          												aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
          												<div className="bg-primary progress-bar" style="width: 25%">
          												</div>
          											</div>
          											<p className="mb-0 text-xs font-semibold text-gray-500">Css<span
          													className="text-xs font-normal float-end">35%</span></p>
          											<div className="mb-4 progress progress-xs progress-animate" role="progressbar"
          												aria-valuenow="35" aria-valuemin="0" aria-valuemax="100">
          												<div className="bg-secondary progress-bar" style="width: 35%">
          												</div>
          											</div>
          											<p className="mb-0 text-xs font-semibold text-gray-500">Js<span
          													className="text-xs font-normal float-end">40%</span></p>
          											<div className="mb-0 progress progress-xs progress-animate" role="progressbar"
          												aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
          												<div className="bg-red-600 progress-bar" style="width: 40%">
          												</div>
          											</div>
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
          									Custom Animated Progress
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 progress progress-animate" role="progressbar" aria-valuenow="10"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-primary-gradient" style="width: 10%"></div>
          								</div>
          								<div className="mb-3 progress progress-animate" role="progressbar" aria-valuenow="20"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-secondary-gradient" style="width: 20%"></div>
          								</div>
          								<div className="mb-3 progress progress-animate" role="progressbar" aria-valuenow="40"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-success-gradient" style="width: 40%"></div>
          								</div>
          								<div className="mb-3 progress progress-animate" role="progressbar" aria-valuenow="60"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-info-gradient" style="width: 60%"></div>
          								</div>
          								<div className="progress progress-animate" role="progressbar" aria-valuenow="80"
          									aria-valuemin="0" aria-valuemax="100">
          									<div className="progress-bar bg-warning-gradient" style="width: 80%"></div>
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
