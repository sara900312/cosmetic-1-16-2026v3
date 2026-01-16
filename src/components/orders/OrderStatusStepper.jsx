import React from 'react';
import { motion } from 'framer-motion';
import {
  Package,
  CheckCircle,
  Truck,
  Home,
  Clock,
  XCircle,
  FileText,
} from 'lucide-react';

const ORDER_STATUSES = {
  pending: {
    label: 'تم استقبال الطلب',
    icon: Package,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-300',
    description: 'تم استقبال طلبك بنجاح',
  },
  reviewing: {
    label: 'قيد المراجعة',
    icon: FileText,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
    description: 'نحن نراجع طلبك',
  },
  accepted: {
    label: 'تم القبول',
    icon: CheckCircle,
    color: 'text-green-500',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
    description: 'تم قبول طلبك من قبل المتجر',
  },
  preparing: {
    label: 'قيد التحضير',
    icon: Clock,
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-300',
    description: 'جاري تحضير طلبك',
  },
  shipped: {
    label: 'تم الشحن',
    icon: Truck,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-300',
    description: 'تم شحن طلبك',
  },
  delivered: {
    label: 'تم التسليم',
    icon: Home,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    description: 'تم تسليم طلبك بنجاح',
  },
  cancelled: {
    label: 'تم الإلغاء',
    icon: XCircle,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-300',
    description: 'تم إلغاء طلبك',
  },
};

const STATUS_ORDER = ['pending', 'reviewing', 'accepted', 'preparing', 'shipped', 'delivered'];

export const OrderStatusStepper = ({ currentStatus = 'pending', showDescription = true }) => {
  const getStatusIndex = (status) => {
    if (status === 'cancelled') return -1;
    return STATUS_ORDER.indexOf(status);
  };

  const currentIndex = getStatusIndex(currentStatus);
  const isCancelled = currentStatus === 'cancelled';
  const statusInfo = ORDER_STATUSES[currentStatus];

  if (!statusInfo) {
    return <div className="text-red-500">حالة غير معروفة: {currentStatus}</div>;
  }

  return (
    <div className="w-full">
      {/* Mobile View - Vertical Timeline */}
      <div className="md:hidden">
        <div className="space-y-4">
          {isCancelled ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-lg border-2 ${statusInfo.bgColor} ${statusInfo.borderColor}`}
            >
              <div className="flex items-center gap-3">
                <statusInfo.icon className={`w-6 h-6 ${statusInfo.color}`} />
                <div>
                  <p className="font-bold text-gray-900">{statusInfo.label}</p>
                  <p className="text-sm text-gray-600">{statusInfo.description}</p>
                </div>
              </div>
            </motion.div>
          ) : (
            STATUS_ORDER.map((status, idx) => {
              const info = ORDER_STATUSES[status];
              const isCompleted = idx < currentIndex;
              const isActive = idx === currentIndex;
              const Icon = info.icon;

              return (
                <motion.div
                  key={status}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Connector line */}
                  {idx < STATUS_ORDER.length - 1 && (
                    <div
                      className={`absolute right-5 top-10 h-6 w-1 transition-colors duration-300 ${
                        isCompleted || isActive ? 'bg-green-500' : 'bg-gray-200'
                      }`}
                    />
                  )}

                  {/* Step item */}
                  <div
                    className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                      isActive
                        ? `${info.bgColor} ${info.borderColor} shadow-md`
                        : isCompleted
                        ? 'bg-green-50 border-green-300'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-6 h-6 flex-shrink-0 transition-colors ${
                          isActive || isCompleted
                            ? isCompleted
                              ? 'text-green-500'
                              : info.color
                            : 'text-gray-300'
                        }`}
                      />
                      <div className="flex-1">
                        <p
                          className={`font-semibold text-sm transition-colors ${
                            isActive || isCompleted
                              ? 'text-gray-900'
                              : 'text-gray-500'
                          }`}
                        >
                          {info.label}
                        </p>
                        {isActive && (
                          <p className="text-xs text-gray-600 mt-1">
                            {info.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* Desktop View - Horizontal Timeline */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between">
          {isCancelled ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`w-full p-6 rounded-xl border-2 ${statusInfo.bgColor} ${statusInfo.borderColor}`}
            >
              <div className="flex items-center gap-4">
                <statusInfo.icon className={`w-8 h-8 flex-shrink-0 ${statusInfo.color}`} />
                <div>
                  <p className="font-bold text-lg text-gray-900">
                    {statusInfo.label}
                  </p>
                  {showDescription && (
                    <p className="text-sm text-gray-600 mt-1">
                      {statusInfo.description}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center w-full gap-2">
              {STATUS_ORDER.map((status, idx) => {
                const info = ORDER_STATUSES[status];
                const isCompleted = idx < currentIndex;
                const isActive = idx === currentIndex;
                const Icon = info.icon;

                return (
                  <React.Fragment key={status}>
                    {/* Step Circle */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex flex-col items-center flex-1"
                    >
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                          isActive
                            ? `${info.bgColor} ${info.borderColor} shadow-lg`
                            : isCompleted
                            ? 'bg-green-50 border-green-300 shadow-sm'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Icon
                          className={`w-6 h-6 transition-colors ${
                            isActive || isCompleted
                              ? isCompleted
                                ? 'text-green-500'
                                : info.color
                              : 'text-gray-300'
                          }`}
                        />
                      </div>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs font-semibold text-gray-700 mt-2 text-center"
                        >
                          {info.label}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Connector Line */}
                    {idx < STATUS_ORDER.length - 1 && (
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: (idx + 0.5) * 0.1 }}
                        className="flex-1 h-1 bg-gray-200 mx-1 origin-left"
                        style={{
                          backgroundColor:
                            isCompleted || isActive ? '#10b981' : '#e5e7eb',
                        }}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>

        {/* Status Description Card */}
        {showDescription && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`mt-6 p-4 rounded-lg border ${statusInfo.borderColor} ${statusInfo.bgColor}`}
          >
            <p className="text-sm text-gray-700">
              <span className="font-semibold">{statusInfo.label}:</span> {statusInfo.description}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default OrderStatusStepper;
