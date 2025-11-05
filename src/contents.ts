import { Func } from "./core/func";
import { MousePointer } from "./core/mousePointer";
import { MyDisplay } from "./core/myDisplay";
import { Util } from "./libs/util";


export class Contents extends MyDisplay {

  public static ORDER_NUM = 30;

  protected _id:number;
  protected _line:Array<Line> = [];

  constructor(opt:any) {
    super(opt)

    this._id = opt.id;

    

    for(let i = 0; i < Contents.ORDER_NUM; i++) {
      const lineEl = document.createElement('div');
      lineEl.classList.add('js-line');
      this.getEl().append(lineEl);
      const line = new Line({
        el:lineEl,
        order:i,
      });
      this._line.push(line);
    }

  }


  protected _update(): void {
    super._update();
  }


  protected _resize(): void {
    super._resize();
  }
}



export class Line extends MyDisplay {

  protected _order:number;

  constructor(opt:any) {
    super(opt)

    this._order = opt.order;
  }


  protected _update(): void {
    super._update();

    // const mx = MousePointer.instance.easeNormal.x;
    const my = MousePointer.instance.easeNormal.y;
    

    let t = ''
    const sub = this._order >= 4 && this._order <= 15;
    const order = sub ? 3 : this._order
    if(this._order === 0) {
      t = 'root/'
    } else {
      t += '　';

      if(this._order === Contents.ORDER_NUM - 1) {
        t += '└'
      } else {
        if(sub) {
          t += '│';
          // t += '　';
          // t += '└';
        } else {
          t += '├'
        }
      }

      const num = Util.map(my * -1, -1, 1, Func.val(30, 50), 0);
      const ang = (this._c + order * 10)

      let barNum = ~~(Util.map(Math.sin(Util.radian(ang)), -1, 1, 0, num))
      // if(this._order === 2) {
      //   barNum = barNumBuf;
      // } else {
      //   barNumBuf = barNum;
      // }
      for(let i = 0; i < barNum; i++) {
        if(sub) {
          // 半角スペース
          t += '&nbsp;';
        } else {
          t += '─'
        }
        
      }

      if(sub) {
        t += '　';
        if(this._order == 2 || this._order == 15) {
          t += '└';
        } else {
          t += '├';
        }
        t += '─';
        t += '─';
        t += '─';

        let barNum2 = ~~(Util.map(Math.sin(Util.radian((this._c * 5 + this._order * 20))), -1, 1, 0, num * 0.5))
        for(let l = 0; l < barNum2; l++) {
          t += '─';
        }
      }

      t += sub ? ' sub/' : ' dir/'
    }
    
    this.el.innerHTML = t;
  }
}