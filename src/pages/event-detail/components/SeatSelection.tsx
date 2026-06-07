
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface SeatSelectionProps {
  ticketType: {
    id: string;
    name: string;
    price: number;
  };
  onClose: () => void;
}

export default function SeatSelection({ ticketType, onClose }: SeatSelectionProps) {
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;

  const unavailableSeats = ['A5', 'A6', 'B7', 'C3', 'C4', 'D8', 'E5', 'F9', 'F10'];

  const toggleSeat = (seat: string) => {
    if (unavailableSeats.includes(seat)) return;
    
    setSelectedSeats(prev => 
      prev.includes(seat) 
        ? prev.filter(s => s !== seat)
        : [...prev, seat]
    );
  };

  const getSeatStatus = (seat: string) => {
    if (unavailableSeats.includes(seat)) return 'unavailable';
    if (selectedSeats.includes(seat)) return 'selected';
    return 'available';
  };

  const handleContinue = () => {
    if (selectedSeats.length > 0) {
      navigate('/checkout', { 
        state: { 
          ticketType, 
          seats: selectedSeats,
          totalPrice: ticketType.price * selectedSeats.length
        } 
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 dark:bg-black/75 z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
              Select Your Seats
            </h2>
            <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              {ticketType.name} - ${ticketType.price} per seat
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center hover:bg-surface-muted rounded-full transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-2xl text-muted-foreground"></i>
          </button>
        </div>

        <div className="p-8">
          {/* Stage */}
          <div className="mb-12">
            <div className="bg-gradient-to-b from-gray-800 to-gray-700 text-white text-center py-4 rounded-lg mb-2">
              <span className="text-sm font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>STAGE</span>
            </div>
            <div className="text-center text-xs text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
              Best view from center seats
            </div>
          </div>

          {/* Seating Chart */}
          <div className="mb-8">
            <div className="flex flex-col gap-3">
              {rows.map(row => (
                <div key={row} className="flex items-center gap-2">
                  <div className="w-8 text-center text-sm font-semibold text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {row}
                  </div>
                  <div className="flex gap-2 flex-1 justify-center">
                    {Array.from({ length: seatsPerRow }, (_, i) => {
                      const seatNumber = i + 1;
                      const seatId = `${row}${seatNumber}`;
                      const status = getSeatStatus(seatId);
                      
                      return (
                        <button
                          key={seatId}
                          onClick={() => toggleSeat(seatId)}
                          disabled={status === 'unavailable'}
                          className={`w-8 h-8 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                            status === 'selected'
                              ? 'bg-emerald-600 text-white scale-110'
                              : status === 'unavailable'
                              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                              : 'bg-surface-muted text-muted-foreground hover:bg-emerald-100 hover:text-emerald-700'
                          }`}
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {seatNumber}
                        </button>
                      );
                    })}
                  </div>
                  <div className="w-8 text-center text-sm font-semibold text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {row}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-8 mb-8 p-4 bg-surface-muted rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-surface-muted rounded-lg"></div>
              <span className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-emerald-600 rounded-lg"></div>
              <span className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-200 rounded-lg"></div>
              <span className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>Unavailable</span>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Selected Seats ({selectedSeats.length})
                </div>
                <div className="text-lg font-bold text-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'No seats selected'}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Total Amount
                </div>
                <div className="text-2xl font-bold text-emerald-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                  ${ticketType.price * selectedSeats.length}
                </div>
              </div>
            </div>
            
            <button
              onClick={handleContinue}
              disabled={selectedSeats.length === 0}
              className={`w-full py-4 rounded-xl font-semibold transition-all whitespace-nowrap ${
                selectedSeats.length > 0
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
                  : 'bg-gray-300 text-muted-foreground cursor-not-allowed'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Continue to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
