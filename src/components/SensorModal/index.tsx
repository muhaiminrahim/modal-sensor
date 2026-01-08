import { useState, useMemo, useCallback } from 'react';
import ModalHeader from './components/ModalHeader';
import { sensorData } from '../../data/sensor';
import SensorList from './components/SensorList';
import SensorStatsAction from './components/SensorStatsAction';
import ModalFooter from './components/ModalFooter';

export default function SensorModal({
  setIsOpen,
}: {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [location, setLocation] = useState('San Diego');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set([]));
  const [ipFilter, setIpFilter] = useState('all');
  const [deviceIdFilter, setDeviceIdFilter] = useState('all');
  const [deviceTypeFilter, setDeviceTypeFilter] = useState('all');
  const [showSelectedOnly, setShowSelectedOnly] = useState(false);

  const allSensors = sensorData;

  const uniqueIPs = useMemo(() => {
    const ips = new Set(allSensors.map((s) => s.ipAddress));
    return ['all', ...Array.from(ips).sort()];
  }, [allSensors]);

  const uniqueDeviceIds = useMemo(() => {
    const ids = new Set(allSensors.map((s) => s.deviceId));
    return ['all', ...Array.from(ids).sort()];
  }, [allSensors]);

  const uniqueDeviceTypes = useMemo(() => {
    const types = new Set(allSensors.map((s) => s.deviceType));
    return ['all', ...Array.from(types).sort()];
  }, [allSensors]);

  const filtered = useMemo(() => {
    let result = [...allSensors];

    if (showSelectedOnly) {
      result = result.filter((s) => selected.has(s.sensorId));
    }

    if (ipFilter !== 'all') {
      result = result.filter((s) => s.ipAddress === ipFilter);
    }

    if (deviceIdFilter !== 'all') {
      result = result.filter((s) => s.deviceId === deviceIdFilter);
    }

    if (deviceTypeFilter !== 'all') {
      result = result.filter((s) => s.deviceType === deviceTypeFilter);
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.sensorId.toLowerCase().includes(q) ||
          s.deviceType.toLowerCase().includes(q) ||
          s.deviceId.toLowerCase().includes(q) ||
          s.deviceLabel.toLowerCase().includes(q) ||
          s.ipAddress.toLowerCase().includes(q)
      );
    }

    return result;
  }, [
    allSensors,
    search,
    ipFilter,
    deviceIdFilter,
    deviceTypeFilter,
    showSelectedOnly,
    selected,
  ]);

  const toggle = useCallback((sensorId: string) => {
    setSelected((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sensorId)) newSet.delete(sensorId);
      else newSet.add(sensorId);
      return newSet;
    });
  }, []);

  const SELECT_STYLE =
    'px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008029] focus:border-transparent bg-white';

  return (
    <div className="fixed inset-0 bg-gray backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div
        className="bg-white rounded-2xl w-full max-w-5xl flex flex-col shadow-2xl"
        style={{ maxHeight: '90vh' }}
      >
        <ModalHeader setIsOpen={setIsOpen} />
        <div className="p-6 flex-1 overflow-hidden flex flex-col gap-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={'w-full ' + SELECT_STYLE}
              >
                <option>San Diego</option>
                <option>Kuala Lumpur</option>
              </select>
            </div>
          </div>
          <div className="p-4 rounded-xl border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search Sensor"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-4 pr-4 py-2.5 border border-gray-300 rounded-lg"
                />
              </div>

              <select
                value={deviceTypeFilter}
                onChange={(e) => setDeviceTypeFilter(e.target.value)}
                className={SELECT_STYLE}
              >
                <option value="all">All Device Types</option>
                {uniqueDeviceTypes.slice(1).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <select
                value={ipFilter}
                onChange={(e) => setIpFilter(e.target.value)}
                className={SELECT_STYLE}
              >
                <option value="all">All IP Addresses</option>
                {uniqueIPs.slice(1).map((ip) => (
                  <option key={ip} value={ip}>
                    {ip}
                  </option>
                ))}
              </select>

              <select
                value={deviceIdFilter}
                onChange={(e) => setDeviceIdFilter(e.target.value)}
                className={SELECT_STYLE}
              >
                <option value="all">All Device IDs</option>
                {uniqueDeviceIds.slice(1).map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <SensorStatsAction
            setSelected={setSelected}
            filtered={filtered}
            totalSelected={selected.size}
            setShowSelectedOnly={setShowSelectedOnly}
            showSelectedOnly={showSelectedOnly}
          />

          <SensorList filtered={filtered} selected={selected} toggle={toggle} />
        </div>

        <ModalFooter
          setIsOpen={setIsOpen}
          total={allSensors.length}
          totalSelected={selected.size}
        />
      </div>
    </div>
  );
}
