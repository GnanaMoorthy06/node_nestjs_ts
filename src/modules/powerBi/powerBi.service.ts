import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";


@Injectable()
export class PowerBiService {
    constructor(
    private readonly dataSource: DataSource
  ) { }
   async projectWidgetService() {
    try {
        const  projectWidgetData = await this.dataSource.query('select * from users ;');
        console.log(projectWidgetData.length);
        if (projectWidgetData.length > 0) {
            return {
                _isSucceed : true,
                _data : projectWidgetData,
                _msg : 'Data retrieved successfully'
            }
        } else {
            return {
                _isSucceed : true,
                _data : [],
                _msg : 'Data not found'
            }
        }
        
    } catch (error) {
        console.log('error', error);
        
    }
    }
   async modelWidgetService() {
    try {
      const  modelWidgetData = await this.dataSource.query('select * from users limit 1;');
         if (modelWidgetData.length > 0) {
            return {
                _isSucceed : true,
                _data : modelWidgetData,
                _msg : 'Data retrieved successfully'
            }
        } else {
            return {
                _isSucceed : true,
                _data : [],
                _msg : 'Data not found'
            }
        }
    } catch (error) {
        console.log('error', error);
        throw error;
        
    }
    }
}