_drivers = [
    {'id': 1, 'name': '赵强', 'phone': '13800000001', 'licenseType': 'B2', 'licenseExpireDate': '2028-05-01', 'hireDate': '2022-01-10', 'status': 'Available', 'drivingHours': 3200, 'violationCount': 1},
    {'id': 2, 'name': '孙晨', 'phone': '13800000002', 'licenseType': 'A2', 'licenseExpireDate': '2029-04-18', 'hireDate': '2021-11-16', 'status': 'OnTrip', 'drivingHours': 4810, 'violationCount': 0},
]

def list_drivers():
    return _drivers

def update_driver_status(driver_id, status):
    for driver in _drivers:
        if driver['id'] == driver_id:
            driver['status'] = status
            return driver
    return None
