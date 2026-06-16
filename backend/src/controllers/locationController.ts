import { Request, Response } from 'express';
import { BOWEN_LOCATIONS } from '../utils/locations';

export const getLocations = (req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    data: {
      locations: BOWEN_LOCATIONS,
    },
  });
};
