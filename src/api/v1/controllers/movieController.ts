import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/constants";
import * as movieService from "../services/moviesService";
import { Movie } from "../models/movieModel";
