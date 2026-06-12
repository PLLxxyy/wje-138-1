_vehicles = [
    {'id': 1, 'plateNo': '沪A-7821', 'type': '冷链车', 'brandModel': '东风天锦 KR', 'purchaseDate': '2023-03-12', 'insuranceExpireDate': '2026-09-30', 'inspectionExpireDate': '2026-11-20', 'status': 'Available', 'mileage': 88210, 'tankCapacity': 380, 'fuelConsumption': 24.6},
    {'id': 2, 'plateNo': '苏E-5520', 'type': '重卡', 'brandModel': '解放 J6P', 'purchaseDate': '2021-08-06', 'insuranceExpireDate': '2026-07-15', 'inspectionExpireDate': '2026-08-22', 'status': 'OnTrip', 'mileage': 210430, 'tankCapacity': 520, 'fuelConsumption': 31.2},
]

def list_vehicles():
    return _vehicles

def update_vehicle_status(vehicle_id, status):
    for vehicle in _vehicles:
        if vehicle['id'] == vehicle_id:
            vehicle['status'] = status
            return vehicle
    return None
