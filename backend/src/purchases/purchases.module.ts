import { Module, forwardRef } from '@nestjs/common';
import { PurchasesController } from './purchases.controller';
import { PurchasesService } from './purchases.service';
import { PrismaModule } from '../prisma/prisma.module';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
	imports: [PrismaModule, forwardRef(() => NotificationsModule)],
	controllers: [PurchasesController],
	providers: [PurchasesService],
	exports: [PurchasesService],
})
export class PurchasesModule {}
