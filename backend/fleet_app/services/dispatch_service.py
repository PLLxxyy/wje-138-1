from datetime import datetime
from fleet_app.services.vehicle_service import update_vehicle_status
from fleet_app.services.driver_service import update_driver_status

_orders = [
    {'id': 1, 'orderNo': 'DSP-20260612-0001', 'vehicleId': 1, 'driverId': 1, 'origin': '上海青浦仓', 'destination': '杭州萧山仓', 'planDepartAt': '2026-06-12 09:00', 'planArriveAt': '2026-06-12 13:30', 'actualDepartAt': None, 'actualArriveAt': None, 'cargo': '冷链食品', 'weight': 8200, 'freight': 7200, 'status': 'Assigned', 'creatorId': 1, 'note': '优先发车'},
    {'id': 2, 'orderNo': 'DSP-20260612-0002', 'vehicleId': 2, 'driverId': 2, 'origin': '苏州园区', 'destination': '宁波北仑', 'planDepartAt': '2026-06-12 14:00', 'planArriveAt': '2026-06-12 20:30', 'actualDepartAt': '2026-06-12 14:15', 'actualArriveAt': None, 'cargo': '建筑材料', 'weight': 16000, 'freight': 9800, 'status': 'InProgress', 'creatorId': 1, 'note': ''},
]

STATUS_TRANSITIONS = {
    'Pending': 'Assigned',
    'Assigned': 'InProgress',
    'InProgress': 'Completed'
}

def list_orders():
    return _orders

def create_order(payload):
    data = _orders[0].copy()
    data.update(payload)
    data['id'] = max(o['id'] for o in _orders) + 1
    data['status'] = 'Pending'
    data['actualDepartAt'] = None
    data['actualArriveAt'] = None
    _orders.append(data)
    return data

def get_order(order_id):
    for order in _orders:
        if order['id'] == order_id:
            return order
    return None

def advance_status(order_id):
    order = get_order(order_id)
    if not order:
        return None
    current_status = order['status']
    next_status = STATUS_TRANSITIONS.get(current_status)
    if not next_status:
        return order
    order['status'] = next_status
    now = datetime.now().strftime('%Y-%m-%d %H:%M')
    if next_status == 'InProgress':
        order['actualDepartAt'] = now
        update_vehicle_status(order['vehicleId'], 'OnTrip')
        update_driver_status(order['driverId'], 'OnTrip')
    elif next_status == 'Completed':
        order['actualArriveAt'] = now
        update_vehicle_status(order['vehicleId'], 'Available')
        update_driver_status(order['driverId'], 'Available')
    return order
