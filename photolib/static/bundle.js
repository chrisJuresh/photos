var Lo = Array.isArray, jc = Array.prototype.indexOf, hs = Array.prototype.includes, As = Array.from, Fc = Object.defineProperty, ba = Object.getOwnPropertyDescriptor, ii = Object.getOwnPropertyDescriptors, Dc = Object.prototype, Bc = Array.prototype, Oo = Object.getPrototypeOf, rl = Object.isExtensible;
function qc(e) {
  return typeof e == "function";
}
const St = () => {
};
function Hc(e) {
  return e();
}
function ao(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ci() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Yc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function ta(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const cn = 2, xa = 4, Xa = 8, ui = 1 << 24, Kn = 16, Wn = 32, Rr = 64, so = 128, Un = 512, en = 1024, tn = 2048, nr = 4096, _n = 8192, In = 16384, ia = 32768, oo = 1 << 25, Br = 65536, vs = 1 << 17, Kc = 1 << 18, Ra = 1 << 19, di = 1 << 20, vr = 1 << 25, sa = 65536, ps = 1 << 21, _a = 1 << 22, jr = 1 << 23, Mr = Symbol("$state"), Uc = Symbol("legacy props"), Wc = Symbol(""), fi = Symbol("attributes"), lo = Symbol("class"), io = Symbol("style"), co = Symbol("text"), is = Symbol("form reset"), Va = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Gc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Xc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Vc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Zc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Jc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Qc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function $c(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function eu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function tu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function nu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ru() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function au() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function su() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ou = 1, lu = 2, hi = 4, iu = 8, cu = 16, uu = 1, du = 2, fu = 4, hu = 8, vu = 16, pu = 1, gu = 2, mu = 4, vi = 1, bu = 2, $t = Symbol("uninitialized"), _u = "http://www.w3.org/1999/xhtml";
function wu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function yu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function xu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function pi(e) {
  return e === this.v;
}
function ku(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function gi(e) {
  return !ku(e, this.v);
}
let Pa = !1;
function Su() {
  Pa = !0;
}
let Ft = null;
function ka(e) {
  Ft = e;
}
function yt(e, t = !1, r) {
  Ft = {
    p: Ft,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ut
    ),
    l: Pa && !t ? { s: null, u: null, $: [] } : null
  };
}
function xt(e) {
  var t = (
    /** @type {ComponentContext} */
    Ft
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Ii(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Ft = t.p, e ?? /** @type {T} */
  {};
}
function Ca() {
  return !Pa || Ft !== null && Ft.l === null;
}
let Qr = [];
function mi() {
  var e = Qr;
  Qr = [], ao(e);
}
function Qn(e) {
  if (Qr.length === 0 && !Ka) {
    var t = Qr;
    queueMicrotask(() => {
      t === Qr && mi();
    });
  }
  Qr.push(e);
}
function Eu() {
  for (; Qr.length > 0; )
    mi();
}
function bi(e) {
  var t = ut;
  if (t === null)
    return bt.f |= jr, e;
  if ((t.f & ia) === 0 && (t.f & xa) === 0)
    throw e;
  Nr(e, t);
}
function Nr(e, t) {
  if (!(t !== null && (t.f & In) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & so) !== 0) {
        if ((t.f & ia) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const Mu = -7169;
function Ut(e, t) {
  e.f = e.f & Mu | t;
}
function Io(e) {
  (e.f & Un) !== 0 || e.deps === null ? Ut(e, en) : Ut(e, nr);
}
function _i(e) {
  if (e !== null)
    for (const t of e)
      (t.f & cn) === 0 || (t.f & sa) === 0 || (t.f ^= sa, _i(
        /** @type {Derived} */
        t.deps
      ));
}
function wi(e, t, r) {
  (e.f & tn) !== 0 ? t.add(e) : (e.f & nr) !== 0 && r.add(e), _i(e.deps), Ut(e, en);
}
let ns = !1;
function Tu(e) {
  var t = ns;
  try {
    return ns = !1, [e(), ns];
  } finally {
    ns = t;
  }
}
function yi(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Qn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let al = !1;
function Au() {
  al || (al = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[is]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ru(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Ja(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function mr(e) {
  var t = bt, r = ut;
  Gn(null), gr(null);
  try {
    return e();
  } finally {
    Gn(t), gr(r);
  }
}
function Pu(e, t, r, a = r) {
  e.addEventListener(t, () => mr(r));
  const s = (
    /** @type {any} */
    e[is]
  );
  s ? e[is] = () => {
    s(), a(!0);
  } : e[is] = () => a(!0), Au();
}
function Cu(e) {
  let t = 0, r = oa(0), a;
  return () => {
    Do() && (n(r), Ps(() => (t === 0 && (a = Gt(() => e(() => Ua(r)))), t += 1, () => {
      Qn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Ua(r));
      });
    })));
  };
}
var zu = Br | Ra;
function Lu(e, t, r, a) {
  new Ou(e, t, r, a);
}
class Ou {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #r = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #n = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #p = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #g = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #b = Cu(() => (this.#d = oa(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        ut
      );
      l.b = this, l.f |= so, a(o);
    }, this.parent = /** @type {Effect} */
    ut.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Qa(() => {
      this.#h();
    }, zu);
  }
  #m() {
    try {
      this.#o = Hn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Qn(s), r && (this.#i = Hn(() => {
      r(
        this.#e,
        () => t,
        () => a
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #_(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        xu();
        return;
      }
      r = !0, a && su(), this.#i !== null && ra(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Nr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Hn(() => t(this.#e)), Qn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Tr();
      r.append(a), this.#o = this.#v(() => Hn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ra(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ft
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Hn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        qo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Hn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          ft
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    wi(t, this.#f, this.#g);
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#t.pending;
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #v(t) {
    var r = ut, a = bt, s = Ft;
    gr(this.#a), Gn(this.#a), ka(this.#a.ctx);
    try {
      return qr.ensure(), t();
    } catch (o) {
      return bi(o), null;
    } finally {
      gr(r), Gn(a), ka(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && ra(this.#n, () => {
      this.#n = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, r) {
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Qn(() => {
      this.#u = !1, this.#d && Ea(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#b(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    ft?.is_fork ? (this.#o && ft.skip_effect(this.#o), this.#n && ft.skip_effect(this.#n), this.#i && ft.skip_effect(this.#i), ft.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Rn(this.#o), this.#o = null), this.#n && (Rn(this.#n), this.#n = null), this.#i && (Rn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Hn(() => {
            var c = (
              /** @type {Effect} */
              ut
            );
            c.b = this, c.f |= so, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return Nr(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Qn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Nr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Nr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Iu(e, t, r, a) {
  const s = Ca() ? Sa : Rs;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    ut
  ), i = Nu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((c.f & In) === 0) {
      i();
      try {
        a([...l, ...g]);
      } catch (b) {
        Nr(b, c);
      }
      gs();
    }
  }
  var v = xi();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(r.map((g) => /* @__PURE__ */ ju(g))).then(d).catch((g) => Nr(g, c)).finally(v);
  }
  u ? u.then(() => {
    i(), h(), gs();
  }) : h();
}
function Nu() {
  var e = (
    /** @type {Effect} */
    ut
  ), t = bt, r = Ft, a = (
    /** @type {Batch} */
    ft
  );
  return function(o = !0) {
    gr(e), Gn(t), ka(r), o && (e.f & In) === 0 && (a?.activate(), a?.apply());
  };
}
function gs(e = !0) {
  gr(null), Gn(null), ka(null), e && ft?.deactivate();
}
function xi() {
  var e = (
    /** @type {Effect} */
    ut
  ), t = e.b, r = (
    /** @type {Batch} */
    ft
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Sa(e) {
  var t = cn | tn;
  return ut !== null && (ut.f |= Ra), {
    ctx: Ft,
    deps: null,
    effects: null,
    equals: pi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      $t
    ),
    wv: 0,
    parent: ut,
    ac: null
  };
}
const Da = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ju(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ut
  );
  a === null && Vc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = oa(
    /** @type {V} */
    $t
  ), l = !bt, c = /* @__PURE__ */ new Set();
  return $u(() => {
    var i = (
      /** @type {Effect} */
      ut
    ), u = ci();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Va && u.reject(g);
      }).finally(gs);
    } catch (g) {
      u.reject(g), gs();
    }
    var d = (
      /** @type {Batch} */
      ft
    );
    if (l) {
      if ((i.f & ia) !== 0)
        var v = xi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(Da);
      else
        for (const g of c.values())
          g.reject(Da);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const h = (g, b = void 0) => {
      v?.(), c.delete(u), b !== Da && (d.activate(), b ? (o.f |= jr, Ea(o, b)) : ((o.f & jr) !== 0 && (o.f ^= jr), Ea(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), Ja(() => {
    for (const i of c)
      i.reject(Da);
  }), new Promise((i) => {
    function u(d) {
      function v() {
        d === s ? i(o) : u(s);
      }
      d.then(v, v);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(e) {
  const t = /* @__PURE__ */ Sa(e);
  return Bi(t), t;
}
// @__NO_SIDE_EFFECTS__
function Rs(e) {
  const t = /* @__PURE__ */ Sa(e);
  return t.equals = gi, t;
}
function Fu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Rn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function No(e) {
  var t, r = ut, a = e.parent;
  if (!Pr && a !== null && e.v !== $t && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (In | _n)) !== 0)
    return wu(), e.v;
  gr(a);
  try {
    e.f &= ~sa, Fu(e), t = Ki(e);
  } finally {
    gr(r);
  }
  return t;
}
function ki(e) {
  var t = No(e);
  if (!e.equals(t) && (e.wv = Hi(), (!ft?.is_fork || e.deps === null) && (ft !== null ? (ft.capture(e, t, !0), uo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Ut(e, en);
    return;
  }
  Pr || ($n !== null ? (Do() || ft?.is_fork) && $n.set(e, t) : Io(e));
}
function Du(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mr(() => {
        t.ac.abort(Va), t.ac = null;
      }), t.fn !== null && (t.teardown = St), Wa(t, 0), Bo(t));
}
function Si(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ma(t);
}
let js = null, fa = null, ft = null, uo = null, $n = null, fo = null, Ka = !1, Fs = !1, ga = null, cs = null;
var sl = 0;
let Bu = 1;
class qr {
  id = Bu++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #r = null;
  /** @type {Batch | null} */
  #t = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values of any signals that are updated in this batch.
   * Tuple format: [value, is_derived] (note: is_derived is false for deriveds, too, if they were overridden via assignment)
   * They keys of this map are identical to `this.#previous`
   * @type {Map<Value, [any, boolean]>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values of any signals (sources and deriveds) that are updated in this batch _before_ those updates took place.
   * They keys of this map are identical to `this.#current`
   * @type {Map<Value, any>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks
   * @type {Set<(batch: Batch) => void>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #a = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #n = /* @__PURE__ */ new Map();
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #i = null;
  /**
   * The root effects that need to be flushed
   * @type {Effect[]}
   */
  #s = [];
  /**
   * Effects created while this batch was active.
   * @type {Effect[]}
   */
  #p = [];
  /**
   * Deferred effects (which run after async work has completed) that are DIRTY
   * @type {Set<Effect>}
   */
  #c = /* @__PURE__ */ new Set();
  /**
   * Deferred effects that are MAYBE_DIRTY
   * @type {Set<Effect>}
   */
  #u = /* @__PURE__ */ new Set();
  /**
   * A map of branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `process`.
   * The value contains child effects that were dirty/maybe_dirty before being reset,
   * so they can be rescheduled if the branch survives.
   * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
   */
  #f = /* @__PURE__ */ new Map();
  /**
   * Inverse of #skipped_branches which we need to tell prior batches to unskip them when committing
   * @type {Set<Effect>}
   */
  #g = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    fa === null ? js = fa = this : (fa.#t = this, this.#r = fa), fa = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
      for (var t = a, r = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          r = !0;
          break;
        }
        t = t.parent;
      }
      if (!r)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#g.delete(t);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(t, r = (a) => this.schedule(a)) {
    var a = this.#f.get(t);
    if (a) {
      this.#f.delete(t);
      for (var s of a.d)
        Ut(s, tn), r(s);
      for (s of a.m)
        Ut(s, nr), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, sl++ > 1e3 && (this.#v(), Hu());
    for (const i of this.#c)
      this.#u.delete(i), Ut(i, tn), this.schedule(i);
    for (const i of this.#u)
      Ut(i, nr), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ga = [], a = [], s = cs = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw Ti(i), this.#b() || this.discard(), u;
      }
    if (ft = null, s.length > 0) {
      var o = qr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (ga = null, cs = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        Mi(i, u);
      s.length > 0 && /** @type {unknown} */
      ft.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#l) i(this);
    this.#l.clear(), uo = this, ol(a), ol(r), uo = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ft
    );
    if (this.#o === 0 && (this.#s.length === 0 || c !== null) && this.#v(), this.#s.length > 0)
      if (c !== null) {
        const i = c;
        i.#s.push(...this.#s.filter((u) => !i.#s.includes(u)));
      } else
        c = this;
    c !== null && c.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= en;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Wn | Rr)) !== 0, c = l && (o & en) !== 0, i = c || (o & _n) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= en : (o & xa) !== 0 ? r.push(s) : $a(s) && ((o & Kn) !== 0 && this.#u.add(s), Ma(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var d = s.next;
        if (d !== null) {
          s = d;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
    for (var t = this.#r; t !== null; ) {
      if (!t.is_fork) {
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
            return t;
      }
      t = t.#r;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & cn) !== 0 && (a.f & (tn | nr)) === 0))
        for (const c of s) {
          var o = c.f;
          if ((o & cn) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var l = (
              /** @type {Effect} */
              c
            );
            o & (_a | Kn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Ut(l, tn), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), ft = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      wi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== $t && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & jr) === 0 && (this.current.set(t, [r, a]), $n?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ft = this;
  }
  deactivate() {
    ft = null, $n = null;
  }
  flush() {
    try {
      Fs = !0, ft = this, this.#m();
    } finally {
      sl = 0, fo = null, ga = null, cs = null, Fs = !1, ft = null, $n = null, na.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Da);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let v = js; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [h, [g, b]] of this.current) {
        if (v.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (t && g !== a)
            v.current.set(h, [g, b]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, g] of this.async_deriveds) {
          const b = v.async_deriveds.get(h);
          b && g.promise.then(b.resolve).catch(b.reject);
        }
      var s = [...v.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        v.current.get(h)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && v.discard();
        else if (r.length > 0) {
          if (t)
            for (const h of this.#g)
              v.unskip_effect(h, (g) => {
                (g.f & (Kn | _a)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            Ei(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, g]) => {
            const b = this.current.get(h);
            return b ? b[0] !== g[0] || b[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#p)
              (h.f & (In | _n | vs)) === 0 && jo(h, u, c) && ((h.f & (_a | Kn)) !== 0 ? (Ut(h, tn), v.schedule(h)) : v.#c.add(h));
          if (v.#s.length > 0 && !v.#d) {
            v.apply();
            for (var d of v.#s)
              v.#y(d, [], []);
            v.#s = [];
          }
          v.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, r) {
    if (this.#o += 1, t) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, Qn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, r) {
    for (const a of t)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    t.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#i ??= ci()).promise;
  }
  static ensure() {
    if (ft === null) {
      const t = ft = new qr();
      !Fs && !Ka && Qn(() => {
        t.#e || t.flush();
      });
    }
    return ft;
  }
  apply() {
    {
      $n = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (fo = t, t.b?.is_pending && (t.f & (xa | Xa | ui)) !== 0 && (t.f & ia) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ga !== null && r === ut && (bt === null || (bt.f & cn) === 0))
        return;
      if ((a & (Rr | Wn)) !== 0) {
        if ((a & en) === 0)
          return;
        r.f ^= en;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? js = r : t.#t = r, r === null ? fa = t : r.#r = t, this.linked = !1;
    }
  }
}
function qu(e) {
  var t = Ka;
  Ka = !0;
  try {
    for (var r; ; ) {
      if (Eu(), ft === null)
        return (
          /** @type {T} */
          r
        );
      ft.flush();
    }
  } finally {
    Ka = t;
  }
}
function Hu() {
  try {
    eu();
  } catch (e) {
    Nr(e, fo);
  }
}
let xr = null;
function ol(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (In | _n)) === 0 && $a(a) && (xr = /* @__PURE__ */ new Set(), Ma(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ji(a), xr?.size > 0)) {
        na.clear();
        for (const s of xr) {
          if ((s.f & (In | _n)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            xr.has(l) && (xr.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (In | _n)) === 0 && Ma(i);
          }
        }
        xr.clear();
      }
    }
    xr = null;
  }
}
function Ei(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & cn) !== 0 ? Ei(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (_a | Kn)) !== 0 && (o & tn) === 0 && jo(s, t, a) && (Ut(s, tn), Fo(
        /** @type {Effect} */
        s
      ));
    }
}
function jo(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (hs.call(t, s))
        return !0;
      if ((s.f & cn) !== 0 && jo(
        /** @type {Derived} */
        s,
        t,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(e, !1), !1;
}
function Fo(e) {
  ft.schedule(e);
}
function Mi(e, t) {
  if (!((e.f & Wn) !== 0 && (e.f & en) !== 0)) {
    (e.f & tn) !== 0 ? t.d.push(e) : (e.f & nr) !== 0 && t.m.push(e), Ut(e, en);
    for (var r = e.first; r !== null; )
      Mi(r, t), r = r.next;
  }
}
function Ti(e) {
  Ut(e, en);
  for (var t = e.first; t !== null; )
    Ti(t), t = t.next;
}
let ms = /* @__PURE__ */ new Set();
const na = /* @__PURE__ */ new Map();
let Ai = !1;
function oa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: pi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function $(e, t) {
  const r = oa(e);
  return Bi(r), r;
}
// @__NO_SIDE_EFFECTS__
function Yu(e, t = !1, r = !0) {
  const a = oa(e);
  return t || (a.equals = gi), Pa && r && Ft !== null && Ft.l !== null && (Ft.l.s ??= []).push(a), a;
}
function w(e, t, r = !1) {
  bt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!er || (bt.f & vs) !== 0) && Ca() && (bt.f & (cn | Kn | _a | vs)) !== 0 && (pr === null || !pr.has(e)) && au();
  let a = r ? Mt(t) : t;
  return Ea(e, a, cs);
}
function Ea(e, t, r = null) {
  if (!e.equals(t)) {
    na.set(e, Pr ? t : e.v);
    var a = qr.ensure();
    if (a.capture(e, t), (e.f & cn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & tn) !== 0 && No(s), $n === null && Io(s);
    }
    e.wv = Hi(), Ri(e, tn, r), Ca() && ut !== null && (ut.f & en) !== 0 && (ut.f & (Wn | Rr)) === 0 && (Bn === null ? nd([e]) : Bn.push(e)), !a.is_fork && ms.size > 0 && !Ai && Ku();
  }
  return t;
}
function Ku() {
  Ai = !1;
  for (const e of ms) {
    (e.f & en) !== 0 && Ut(e, nr);
    let t;
    try {
      t = $a(e);
    } catch {
      t = !0;
    }
    t && Ma(e);
  }
  ms.clear();
}
function Uu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return w(e, r), a;
}
function Ua(e) {
  w(e, e.v + 1);
}
function Ri(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = Ca(), o = a.length, l = 0; l < o; l++) {
      var c = a[l], i = c.f;
      if (!(!s && c === ut)) {
        var u = (i & tn) === 0;
        if (u && Ut(c, t), (i & vs) !== 0)
          ms.add(
            /** @type {Effect} */
            c
          );
        else if ((i & cn) !== 0) {
          var d = (
            /** @type {Derived} */
            c
          );
          $n?.delete(d), (i & sa) === 0 && (i & Un && (ut === null || (ut.f & ps) === 0) && (c.f |= sa), Ri(d, nr, r));
        } else if (u) {
          var v = (
            /** @type {Effect} */
            c
          );
          (i & Kn) !== 0 && xr !== null && xr.add(v), r !== null ? r.push(v) : Fo(v);
        }
      }
    }
}
function Mt(e) {
  if (typeof e != "object" || e === null || Mr in e)
    return e;
  const t = Oo(e);
  if (t !== Dc && t !== Bc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Lo(e), s = /* @__PURE__ */ $(0), o = aa, l = (c) => {
    if (aa === o)
      return c();
    var i = bt, u = aa;
    Gn(null), cl(o);
    var d = c();
    return Gn(i), cl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && nu();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ $(u.value);
          return r.set(i, v), v;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ $($t));
            r.set(i, d), Ua(s);
          }
        } else
          w(u, $t), Ua(s);
        return !0;
      },
      get(c, i, u) {
        if (i === Mr)
          return e;
        var d = r.get(i), v = i in c;
        if (d === void 0 && (!v || ba(c, i)?.writable) && (d = l(() => {
          var g = Mt(v ? c[i] : $t), b = /* @__PURE__ */ $(g);
          return b;
        }), r.set(i, d)), d !== void 0) {
          var h = n(d);
          return h === $t ? void 0 : h;
        }
        return Reflect.get(c, i, u);
      },
      getOwnPropertyDescriptor(c, i) {
        var u = Reflect.getOwnPropertyDescriptor(c, i);
        if (u && "value" in u) {
          var d = r.get(i);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(i), h = v?.v;
          if (v !== void 0 && h !== $t)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return u;
      },
      has(c, i) {
        if (i === Mr)
          return !0;
        var u = r.get(i), d = u !== void 0 && u.v !== $t || Reflect.has(c, i);
        if (u !== void 0 || ut !== null && (!d || ba(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Mt(c[i]) : $t, g = /* @__PURE__ */ $(h);
            return g;
          }), r.set(i, u));
          var v = n(u);
          if (v === $t)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var v = r.get(i), h = i in c;
        if (a && i === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var b = r.get(g + "");
            b !== void 0 ? w(b, $t) : g in c && (b = l(() => /* @__PURE__ */ $($t)), r.set(g + "", b));
          }
        if (v === void 0)
          (!h || ba(c, i)?.writable) && (v = l(() => /* @__PURE__ */ $(void 0)), w(v, Mt(u)), r.set(i, v));
        else {
          h = v.v !== $t;
          var _ = l(() => Mt(u));
          w(v, _);
        }
        var p = Reflect.getOwnPropertyDescriptor(c, i);
        if (p?.set && p.set.call(d, u), !h) {
          if (a && typeof i == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(i);
            Number.isInteger(k) && k >= x.v && w(x, k + 1);
          }
          Ua(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((v) => {
          var h = r.get(v);
          return h === void 0 || h.v !== $t;
        });
        for (var [u, d] of r)
          d.v !== $t && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        ru();
      }
    }
  );
}
function ll(e) {
  try {
    if (e !== null && typeof e == "object" && Mr in e)
      return e[Mr];
  } catch {
  }
  return e;
}
function Wu(e, t) {
  return Object.is(ll(e), ll(t));
}
var fn, Pi, Ci, zi;
function Gu() {
  if (fn === void 0) {
    fn = window, Pi = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ci = ba(t, "firstChild").get, zi = ba(t, "nextSibling").get, rl(e) && (e[lo] = void 0, e[fi] = null, e[io] = void 0, e.__e = void 0), rl(r) && (r[co] = void 0);
  }
}
function Tr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function kr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ci.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Za(e) {
  return (
    /** @type {TemplateNode | null} */
    zi.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ kr(e);
}
function Je(e, t = !1) {
  {
    var r = /* @__PURE__ */ kr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Za(r) : r;
  }
}
function m(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Za(a);
  return a;
}
function Xu(e) {
  e.textContent = "";
}
function Li() {
  return !1;
}
function Vu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Oi(e) {
  ut === null && (bt === null && $c(), Qc()), Pr && Jc();
}
function Zu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function br(e, t) {
  var r = ut;
  r !== null && (r.f & _n) !== 0 && (e |= _n);
  var a = {
    ctx: Ft,
    deps: null,
    nodes: null,
    f: e | tn | Un,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  ft?.register_created_effect(a);
  var s = a;
  if ((e & xa) !== 0)
    ga !== null ? ga.push(a) : qr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ma(a);
    } catch (l) {
      throw Rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ra) === 0 && (s = s.first, (e & Kn) !== 0 && (e & Br) !== 0 && s !== null && (s.f |= Br));
  }
  if (s !== null && (s.parent = r, r !== null && Zu(s, r), bt !== null && (bt.f & cn) !== 0 && (e & Rr) === 0)) {
    var o = (
      /** @type {Derived} */
      bt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Do() {
  return bt !== null && !er;
}
function Ja(e) {
  const t = br(Xa, null);
  return Ut(t, en), t.teardown = e, t;
}
function Tt(e) {
  Oi();
  var t = (
    /** @type {Effect} */
    ut.f
  ), r = !bt && (t & Wn) !== 0 && Ft !== null && !Ft.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Ft
    );
    (a.e ??= []).push(e);
  } else
    return Ii(e);
}
function Ii(e) {
  return br(xa | di, e);
}
function Ju(e) {
  return Oi(), br(Xa | di, e);
}
function Qu(e) {
  qr.ensure();
  const t = br(Rr | Ra, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ra(t, () => {
      Rn(t), a(void 0);
    }) : (Rn(t), a(void 0));
  });
}
function za(e) {
  return br(xa, e);
}
function $u(e) {
  return br(_a | Ra, e);
}
function Ps(e, t = 0) {
  return br(Xa | t, e);
}
function q(e, t = [], r = [], a = []) {
  Iu(a, t, r, (s) => {
    br(Xa, () => {
      e(...s.map(n));
    });
  });
}
function Qa(e, t = 0) {
  var r = br(Kn | t, e);
  return r;
}
function Hn(e) {
  return br(Wn | Ra, e);
}
function Ni(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Pr, a = bt;
    il(!0), Gn(null);
    try {
      t.call(null);
    } finally {
      il(r), Gn(a);
    }
  }
}
function Bo(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && mr(() => {
      s.abort(Va);
    });
    var a = r.next;
    (r.f & Rr) !== 0 ? r.parent = null : Rn(r, t), r = a;
  }
}
function ed(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Wn) === 0 && Rn(t), t = r;
  }
}
function Rn(e, t = !0) {
  var r = !1;
  (t || (e.f & Kc) !== 0) && e.nodes !== null && e.nodes.end !== null && (td(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= oo, Bo(e, t && !r), Wa(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ni(e), e.f ^= oo, e.f |= In;
  var s = e.parent;
  s !== null && s.first !== null && ji(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function td(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Za(e);
    e.remove(), e = r;
  }
}
function ji(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ra(e, t, r = !0) {
  var a = [];
  Fi(e, a, !0);
  var s = () => {
    r && Rn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function Fi(e, t, r) {
  if ((e.f & _n) === 0) {
    e.f ^= _n;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Rr) === 0) {
        var l = (s.f & Br) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Wn) !== 0 && (e.f & Kn) !== 0;
        Fi(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function bs(e) {
  Di(e, !0);
}
function Di(e, t) {
  if ((e.f & _n) !== 0) {
    e.f ^= _n, (e.f & en) === 0 && (Ut(e, tn), qr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Br) !== 0 || (r.f & Wn) !== 0;
      Di(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function qo(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Za(r);
      t.append(r), r = s;
    }
}
let us = !1, Pr = !1;
function il(e) {
  Pr = e;
}
let bt = null, er = !1;
function Gn(e) {
  bt = e;
}
let ut = null;
function gr(e) {
  ut = e;
}
let pr = null;
function Bi(e) {
  bt !== null && (pr ??= /* @__PURE__ */ new Set()).add(e);
}
let Tn = null, Ln = 0, Bn = null;
function nd(e) {
  Bn = e;
}
let qi = 1, $r = 0, aa = $r;
function cl(e) {
  aa = e;
}
function Hi() {
  return ++qi;
}
function $a(e) {
  var t = e.f;
  if ((t & tn) !== 0)
    return !0;
  if (t & cn && (e.f &= ~sa), (t & nr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if ($a(
        /** @type {Derived} */
        o
      ) && ki(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Un) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    $n === null && Ut(e, en);
  }
  return !1;
}
function Yi(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(pr !== null && pr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & cn) !== 0 ? Yi(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Ut(o, tn) : (o.f & en) !== 0 && Ut(o, nr), Fo(
        /** @type {Effect} */
        o
      ));
    }
}
function Ki(e) {
  var t = Tn, r = Ln, a = Bn, s = bt, o = pr, l = Ft, c = er, i = aa, u = e.f;
  Tn = /** @type {null | Value[]} */
  null, Ln = 0, Bn = null, bt = (u & (Wn | Rr)) === 0 ? e : null, pr = null, ka(e.ctx), er = !1, aa = ++$r, e.ac !== null && (mr(() => {
    e.ac.abort(Va);
  }), e.ac = null);
  try {
    e.f |= ps;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= ia;
    var h = e.deps, g = ft?.is_fork;
    if (Tn !== null) {
      var b;
      if (g || Wa(e, Ln), h !== null && Ln > 0)
        for (h.length = Ln + Tn.length, b = 0; b < Tn.length; b++)
          h[Ln + b] = Tn[b];
      else
        e.deps = h = Tn;
      if (Do() && (e.f & Un) !== 0)
        for (b = Ln; b < h.length; b++)
          (h[b].reactions ??= []).push(e);
    } else !g && h !== null && Ln < h.length && (Wa(e, Ln), h.length = Ln);
    if (Ca() && Bn !== null && !er && h !== null && (e.f & (cn | nr | tn)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      Bn.length; b++)
        Yi(
          Bn[b],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if ($r++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = $r;
      if (t !== null)
        for (const _ of t)
          _.rv = $r;
      Bn !== null && (a === null ? a = Bn : a.push(.../** @type {Source[]} */
      Bn));
    }
    return (e.f & jr) !== 0 && (e.f ^= jr), v;
  } catch (_) {
    return bi(_);
  } finally {
    e.f ^= ps, Tn = t, Ln = r, Bn = a, bt = s, pr = o, ka(l), er = c, aa = i;
  }
}
function rd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = jc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & cn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Tn === null || !hs.call(Tn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Un) !== 0 && (o.f ^= Un, o.f &= ~sa), o.v !== $t && Io(o), o.ac !== null && mr(() => {
      o.ac.abort(Va), o.ac = null, Ut(o, tn);
    }), Du(o), Wa(o, 0);
  }
}
function Wa(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      rd(e, r[a]);
}
function Ma(e) {
  var t = e.f;
  if ((t & In) === 0) {
    Ut(e, en);
    var r = ut, a = us;
    ut = e, us = (t & (Wn | Rr)) === 0;
    try {
      (t & (Kn | ui)) !== 0 ? ed(e) : Bo(e), Ni(e);
      var s = Ki(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = qi;
      var o;
    } finally {
      us = a, ut = r;
    }
  }
}
async function Hr() {
  await Promise.resolve(), qu();
}
function n(e) {
  var t = e.f, r = (t & cn) !== 0;
  if (bt !== null && !er) {
    var a = ut !== null && (ut.f & In) !== 0;
    if (!a && (pr === null || !pr.has(e))) {
      var s = bt.deps;
      if ((bt.f & ps) !== 0)
        e.rv < $r && (e.rv = $r, Tn === null && s !== null && s[Ln] === e ? Ln++ : Tn === null ? Tn = [e] : Tn.push(e));
      else {
        bt.deps ??= [], hs.call(bt.deps, e) || bt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [bt] : hs.call(o, bt) || o.push(bt);
      }
    }
  }
  if (Pr && na.has(e))
    return na.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Pr) {
      var c = l.v;
      return ((l.f & en) === 0 && l.reactions !== null || Wi(l)) && (c = No(l)), na.set(l, c), c;
    }
    var i = (l.f & Un) === 0 && !er && bt !== null && (us || (bt.f & Un) !== 0), u = (l.f & ia) === 0;
    $a(l) && (i && (l.f |= Un), ki(l)), i && !u && (Si(l), Ui(l));
  }
  if ($n?.has(e))
    return $n.get(e);
  if ((e.f & jr) !== 0)
    throw e.v;
  return e.v;
}
function Ui(e) {
  if (e.f |= Un, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & cn) !== 0 && (t.f & Un) === 0 && (Si(
        /** @type {Derived} */
        t
      ), Ui(
        /** @type {Derived} */
        t
      ));
}
function Wi(e) {
  if (e.v === $t) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (na.has(t) || (t.f & cn) !== 0 && Wi(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Gt(e) {
  var t = er;
  try {
    return er = !0, e();
  } finally {
    er = t;
  }
}
function ad(e) {
  if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
    if (Mr in e)
      ho(e);
    else if (!Array.isArray(e))
      for (let t in e) {
        const r = e[t];
        typeof r == "object" && r && Mr in r && ho(r);
      }
  }
}
function ho(e, t = /* @__PURE__ */ new Set()) {
  if (typeof e == "object" && e !== null && // We don't want to traverse DOM elements
  !(e instanceof EventTarget) && !t.has(e)) {
    t.add(e), e instanceof Date && e.getTime();
    for (let a in e)
      try {
        ho(e[a], t);
      } catch {
      }
    const r = Oo(e);
    if (r !== Object.prototype && r !== Array.prototype && r !== Map.prototype && r !== Set.prototype && r !== Date.prototype) {
      const a = ii(r);
      for (let s in a) {
        const o = a[s].get;
        if (o)
          try {
            o.call(e);
          } catch {
          }
      }
    }
  }
}
const sd = ["touchstart", "touchmove"];
function od(e) {
  return sd.includes(e);
}
const Ba = Symbol("events"), Gi = /* @__PURE__ */ new Set(), vo = /* @__PURE__ */ new Set();
function ld(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || po.call(t, o), !o.cancelBubble)
      return mr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Qn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function zt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = ld(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ja(() => {
    t.removeEventListener(e, l, o);
  });
}
function V(e, t, r) {
  (t[Ba] ??= {})[e] = r;
}
function Rt(e) {
  for (var t = 0; t < e.length; t++)
    Gi.add(e[t]);
  for (var r of vo)
    r(e);
}
let ul = null;
function po(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  ul = e;
  var l = 0, c = ul === e && e[Ba];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Ba] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Fc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = bt, v = ut;
    Gn(null), gr(null);
    try {
      for (var h, g = []; o !== null && o !== t; ) {
        try {
          var b = o[Ba]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && b.call(o, e);
        } catch (_) {
          h ? g.push(_) : h = _;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let _ of g)
          queueMicrotask(() => {
            throw _;
          });
        throw h;
      }
    } finally {
      e[Ba] = t, delete e.currentTarget, Gn(d), gr(v);
    }
  }
}
const id = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function cd(e) {
  return (
    /** @type {string} */
    id?.createHTML(e) ?? e
  );
}
function Xi(e) {
  var t = Vu("template");
  return t.innerHTML = cd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ta(e, t) {
  var r = (
    /** @type {Effect} */
    ut
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function C(e, t) {
  var r = (t & vi) !== 0, a = (t & bu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Xi(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ kr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Pi ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ta(c, i);
    } else
      Ta(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function ud(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & vi) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        Xi(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ kr(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ kr(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ kr(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ kr(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ta(d, v);
    } else
      Ta(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function yn(e, t) {
  return /* @__PURE__ */ ud(e, t, "svg");
}
function an(e = "") {
  {
    var t = Tr(e + "");
    return Ta(t, t), t;
  }
}
function On() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Tr();
  return e.append(t, r), Ta(t, r), e;
}
function S(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let go = !0;
function N(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[co] ??= e.nodeValue) && (e[co] = r, e.nodeValue = `${r}`);
}
function dd(e, t) {
  return fd(e, t);
}
const rs = /* @__PURE__ */ new Map();
function fd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  Gu();
  var i = void 0, u = Qu(() => {
    var d = r ?? t.appendChild(Tr());
    Lu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        yt({});
        var b = (
          /** @type {ComponentContext} */
          Ft
        );
        o && (b.c = o), s && (a.$$events = s), go = l, i = e(g, a) || {}, go = !0, xt();
      },
      c
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var b = 0; b < g.length; b++) {
        var _ = g[b];
        if (!v.has(_)) {
          v.add(_);
          var p = od(_);
          for (const R of [t, document]) {
            var x = rs.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), rs.set(R, x));
            var k = x.get(_);
            k === void 0 ? (R.addEventListener(_, po, { passive: p }), x.set(_, 1)) : x.set(_, k + 1);
          }
        }
      }
    };
    return h(As(Gi)), vo.add(h), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var b = (
            /** @type {Map<string, number>} */
            rs.get(p)
          ), _ = (
            /** @type {number} */
            b.get(g)
          );
          --_ == 0 ? (p.removeEventListener(g, po), b.delete(g), b.size === 0 && rs.delete(p)) : b.set(g, _);
        }
      vo.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return hd.set(i, u), i;
}
let hd = /* @__PURE__ */ new WeakMap();
class Ho {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #r = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    this.anchor = t, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#r.get(r);
      if (a)
        bs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (bs(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const c = this.#t.get(l);
        c && (Rn(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            qo(l, u), u.append(Tr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Rn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ra(l, c, !1)) : c();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Rn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      ft
    ), s = Li();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Tr();
        o.append(l), this.#t.set(t, {
          effect: Hn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          Hn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [c, i] of this.#r)
        c === t ? a.unskip_effect(i) : a.skip_effect(i);
      for (const [c, i] of this.#t)
        c === t ? a.unskip_effect(i.effect) : a.skip_effect(i.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function J(e, t, r = !1) {
  var a = new Ho(e), s = r ? Br : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  Qa(() => {
    var l = !1;
    t((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const vd = Symbol("NaN");
function _s(e, t, r) {
  var a = new Ho(e), s = !Ca();
  Qa(() => {
    var o = t();
    o !== o && (o = /** @type {any} */
    vd), s && o !== null && typeof o == "object" && (o = /** @type {V} */
    {}), a.ensure(o, r);
  });
}
function Yn(e, t) {
  return t;
}
function pd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let v = t[c];
    ra(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            mo(e, As(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var i = a.length === 0 && r !== null;
    if (i) {
      var u = (
        /** @type {Element} */
        r
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Xu(d), d.append(u), e.items.clear();
    }
    mo(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function mo(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const c of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(c).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= vr;
      const l = document.createDocumentFragment();
      qo(o, l);
    } else
      Rn(t[s], r);
  }
}
var dl;
function it(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & hi) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Tr());
  }
  var d = null, v = /* @__PURE__ */ Rs(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Lo(R) ? R : R == null ? [] : As(R)
    );
  }), h, g = /* @__PURE__ */ new Map(), b = !0;
  function _(R) {
    (k.effect.f & In) === 0 && (k.pending.delete(R), k.fallback = d, gd(k, h, l, t, a), d !== null && (h.length === 0 ? (d.f & vr) === 0 ? bs(d) : (d.f ^= vr, qa(d, null, l)) : ra(d, () => {
      d = null;
    })));
  }
  function p(R) {
    k.pending.delete(R);
  }
  var x = Qa(() => {
    h = /** @type {V[]} */
    n(v);
    for (var R = h.length, T = /* @__PURE__ */ new Set(), E = (
      /** @type {Batch} */
      ft
    ), A = Li(), L = 0; L < R; L += 1) {
      var O = h[L], P = a(O, L), F = b ? null : c.get(P);
      F ? (F.v && Ea(F.v, O), F.i && Ea(F.i, L), A && E.unskip_effect(F.e)) : (F = md(
        c,
        b ? l : dl ??= Tr(),
        O,
        P,
        L,
        s,
        t,
        r
      ), b || (F.e.f |= vr), c.set(P, F)), T.add(P);
    }
    if (R === 0 && o && !d && (b ? d = Hn(() => o(l)) : (d = Hn(() => o(dl ??= Tr())), d.f |= vr)), R > T.size && Zc(), !b)
      if (g.set(E, T), A) {
        for (const [I, j] of c)
          T.has(I) || E.skip_effect(j.e);
        E.oncommit(_), E.ondiscard(p);
      } else
        _(E);
    n(v);
  }), k = { effect: x, items: c, pending: g, outrogroups: null, fallback: d };
  b = !1;
}
function ja(e) {
  for (; e !== null && (e.f & Wn) === 0; )
    e = e.next;
  return e;
}
function gd(e, t, r, a, s) {
  var o = (a & iu) !== 0, l = t.length, c = e.items, i = ja(e.effect.first), u, d = null, v, h = [], g = [], b, _, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      b = t[x], _ = s(b, x), p = /** @type {EachItem} */
      c.get(_).e, (p.f & vr) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (b = t[x], _ = s(b, x), p = /** @type {EachItem} */
    c.get(_).e, e.outrogroups !== null)
      for (const F of e.outrogroups)
        F.pending.delete(p), F.done.delete(p);
    if ((p.f & _n) !== 0 && (bs(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & vr) !== 0)
      if (p.f ^= vr, p === i)
        qa(p, null, r);
      else {
        var k = d ? d.next : i;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Or(e, d, p), Or(e, p, k), qa(p, k, r), d = p, h = [], g = [], i = ja(d.next);
        continue;
      }
    if (p !== i) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < g.length) {
          var R = g[0], T;
          d = R.prev;
          var E = h[0], A = h[h.length - 1];
          for (T = 0; T < h.length; T += 1)
            qa(h[T], R, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          Or(e, E.prev, A.next), Or(e, d, E), Or(e, A, R), i = R, d = A, x -= 1, h = [], g = [];
        } else
          u.delete(p), qa(p, i, r), Or(e, p.prev, p.next), Or(e, p, d === null ? e.effect.first : d.next), Or(e, d, p), d = p;
        continue;
      }
      for (h = [], g = []; i !== null && i !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(i), g.push(i), i = ja(i.next);
      if (i === null)
        continue;
    }
    (p.f & vr) === 0 && h.push(p), d = p, i = ja(p.next);
  }
  if (e.outrogroups !== null) {
    for (const F of e.outrogroups)
      F.pending.size === 0 && (mo(e, As(F.done)), e.outrogroups?.delete(F));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var L = [];
    if (u !== void 0)
      for (p of u)
        (p.f & _n) === 0 && L.push(p);
    for (; i !== null; )
      (i.f & _n) === 0 && i !== e.fallback && L.push(i), i = ja(i.next);
    var O = L.length;
    if (O > 0) {
      var P = (a & hi) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < O; x += 1)
          L[x].nodes?.a?.measure();
        for (x = 0; x < O; x += 1)
          L[x].nodes?.a?.fix();
      }
      pd(e, L, P);
    }
  }
  o && Qn(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function md(e, t, r, a, s, o, l, c) {
  var i = (l & ou) !== 0 ? (l & cu) === 0 ? /* @__PURE__ */ Yu(r, !1, !1) : oa(r) : null, u = (l & lu) !== 0 ? oa(s) : null;
  return {
    v: i,
    i: u,
    e: Hn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function qa(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & vr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Za(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Or(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Cs(e, t, ...r) {
  var a = new Ho(e);
  Qa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Br);
}
const bd = () => performance.now(), Sr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => bd(),
  tasks: /* @__PURE__ */ new Set()
};
function Vi() {
  const e = Sr.now();
  Sr.tasks.forEach((t) => {
    t.c(e) || (Sr.tasks.delete(t), t.f());
  }), Sr.tasks.size !== 0 && Sr.tick(Vi);
}
function _d(e) {
  let t;
  return Sr.tasks.size === 0 && Sr.tick(Vi), {
    promise: new Promise((r) => {
      Sr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Sr.tasks.delete(t);
    }
  };
}
function as(e, t) {
  mr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function wd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function fl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = wd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const yd = (e) => e;
function xd(e, t, r) {
  var a = (
    /** @type {Effect} */
    ut
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, c, i = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (c?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        c = ws(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            c?.abort(), c = void 0;
          }
        );
      }
    },
    fix() {
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: v } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          i = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = v;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var b = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            h.transform = h.transform ? `${h.transform} ${b}` : b;
          }
        }
      }
    },
    unfix() {
      if (i) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = i.position, u.width = i.width, u.height = i.height, u.transform = i.transform;
      }
    }
  }, s.a.element = e;
}
function Yr(e, t, r, a) {
  var s = (e & pu) !== 0, o = (e & gu) !== 0, l = s && o, c = (e & mu) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, h, g;
  function b() {
    return mr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var _ = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || h?.abort(), h = ws(
        t,
        b(),
        g,
        1,
        () => {
          as(t, "introstart");
        },
        () => {
          as(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, g = ws(
        t,
        b(),
        h,
        0,
        () => {
          as(t, "outrostart");
        },
        () => {
          as(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ut
  );
  if ((p.nodes.t ??= []).push(_), s && go) {
    var x = c;
    if (!x) {
      for (var k = (
        /** @type {Effect | null} */
        p.parent
      ); k && (k.f & Br) !== 0; )
        for (; (k = k.parent) && (k.f & Kn) === 0; )
          ;
      x = !k || (k.f & ia) !== 0;
    }
    x && za(() => {
      Gt(() => _.in());
    });
  }
}
function ws(e, t, r, a, s, o) {
  var l = a === 1;
  if (qc(t)) {
    var c, i = !1;
    return Qn(() => {
      if (!i) {
        var x = t({ direction: l ? "in" : "out" });
        c = ws(e, x, r, a, s, o);
      }
    }), {
      abort: () => {
        i = !0, c?.abort();
      },
      deactivate: () => c.deactivate(),
      reset: () => c.reset(),
      t: () => c.t()
    };
  }
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: St,
      deactivate: St,
      reset: St,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: h = yd } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var b = fl(d(0, 1));
    g.push(b, b);
  }
  var _ = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - x, R = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), T = [];
    if (R > 0) {
      var E = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), L = 0; L <= A; L += 1) {
          var O = x + k * h(L / A), P = fl(d(O, 1 - O));
          T.push(P), E ||= P.overflow === "hidden";
        }
      E && (e.style.overflow = "hidden"), _ = () => {
        var F = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + k * h(F / R);
      }, v && _d(() => {
        if (p.playState !== "running") return !1;
        var F = _();
        return v(F, 1 - F), !0;
      });
    }
    p = e.animate(T, { duration: R, fill: "forwards" }), p.onfinish = () => {
      _ = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = St);
    },
    deactivate: () => {
      o = St;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => _()
  };
}
function sn(e, t, r) {
  za(() => {
    var a = Gt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Zi(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Zi(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function kd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Zi(e)) && (a && (a += " "), a += t);
  return a;
}
function Yo(e) {
  return typeof e == "object" ? kd(e) : e ?? "";
}
const hl = [...` 	
\r\f \v\uFEFF`];
function Sd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || hl.includes(a[l - 1])) && (c === a.length || hl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function vl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Ed(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += vl(a)), s && (r += vl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Fe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[lo]
  );
  if (l !== r || l === void 0) {
    var c = Sd(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[lo] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function Ds(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Et(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[io]
  );
  if (s !== t) {
    var o = Ed(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[io] = t;
  } else a && (Array.isArray(a) ? (Ds(e, r?.[0], a[0]), Ds(e, r?.[1], a[1], "important")) : Ds(e, r, a));
  return a;
}
function Ha(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Lo(t))
      return yu();
    for (var a of e.options)
      a.selected = t.includes(pl(a));
    return;
  }
  for (a of e.options) {
    var s = pl(a);
    if (Wu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function ss(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Ha(e, e.__value);
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Ja(() => {
    t.disconnect();
  });
}
function pl(e) {
  return "__value" in e ? e.__value : e.value;
}
const Md = Symbol("is custom element"), Td = Symbol("is html"), Ad = Gc ? "progress" : "PROGRESS";
function Ir(e, t) {
  var r = Ko(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Ad) || (e.value = t ?? "");
}
function Rd(e, t) {
  var r = Ko(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ae(e, t, r, a) {
  var s = Ko(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Wc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Pd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Ko(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[fi] ??= {
      [Md]: e.nodeName.includes("-"),
      [Td]: e.namespaceURI === _u
    }
  );
}
var gl = /* @__PURE__ */ new Map();
function Pd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = gl.get(t);
  if (r) return r;
  gl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = ii(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Oo(s);
  }
  return r;
}
function Ji(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Pu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Bs(e) ? qs(o) : o, r(o), ft !== null && a.add(ft), await Hr(), o !== (o = t())) {
      var l = e.selectionStart, c = e.selectionEnd, i = e.value.length;
      if (e.value = o ?? "", c !== null) {
        var u = e.value.length;
        l === c && c === i && u > i ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(c, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Gt(t) == null && e.value && (r(Bs(e) ? qs(e.value) : e.value), ft !== null && a.add(ft)), Ps(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ft
      );
      if (a.has(o))
        return;
    }
    Bs(e) && s === qs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Bs(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function qs(e) {
  return e === "" ? null : +e;
}
class Uo {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(t) {
    this.#t = t;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(t, r) {
    var a = this.#e.get(t) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(t, a), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          Uo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Cd = /* @__PURE__ */ new Uo({
  box: "border-box"
});
function Kr(e, t, r) {
  var a = Cd.observe(e, () => r(e[t]));
  za(() => (Gt(() => r(e[t])), a));
}
function Hs(e, t) {
  return e === t || e?.[Mr] === t;
}
function wn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Ft.r
  ), o = (
    /** @type {Effect} */
    ut
  );
  return za(() => {
    var l, c;
    return Ps(() => {
      l = c, c = [], Gt(() => {
        Hs(r(...c), e) || (t(e, ...c), l && Hs(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & oo; )
        i = i.parent;
      const u = () => {
        c && Hs(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function zd(e, t, r = t) {
  var a = e === "x", s = () => mr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  Ps(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), za(s), Ja(() => {
    removeEventListener("scroll", s);
  });
}
function Qi(e, t) {
  Ru(window, ["resize"], () => mr(() => t(window[e])));
}
function Ld(e = !1) {
  const t = (
    /** @type {ComponentContextLegacy} */
    Ft
  ), r = t.l.u;
  if (!r) return;
  let a = () => ad(t.s);
  if (e) {
    let s = 0, o = (
      /** @type {Record<string, any>} */
      {}
    );
    const l = /* @__PURE__ */ Sa(() => {
      let c = !1;
      const i = t.s;
      for (const u in i)
        i[u] !== o[u] && (o[u] = i[u], c = !0);
      return c && s++, s;
    });
    a = () => n(l);
  }
  r.b.length && Ju(() => {
    ml(t, a), ao(r.b);
  }), Tt(() => {
    const s = Gt(() => r.m.map(Hc));
    return () => {
      for (const o of s)
        typeof o == "function" && o();
    };
  }), r.a.length && Tt(() => {
    ml(t, a), ao(r.a);
  });
}
function ml(e, t) {
  if (e.l.s)
    for (const r of e.l.s) n(r);
  t();
}
function de(e, t, r, a) {
  var s = !Pa || (r & du) !== 0, o = (r & hu) !== 0, l = (r & vu) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Sa(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? Gt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let v;
  if (o) {
    var h = Mr in e || Uc in e;
    v = ba(e, t)?.set ?? (h && t in e ? (T) => e[t] = T : void 0);
  }
  var g, b = !1;
  o ? [g, b] = Tu(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (s && tu(), v(g)));
  var _;
  if (s ? _ = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (i = !0, T);
  } : _ = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T !== void 0 && (c = /** @type {V} */
    void 0), T === void 0 ? c : T;
  }, s && (r & fu) === 0)
    return _;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, E) {
        return arguments.length > 0 ? ((!s || !E || p || b) && v(E ? _() : T), T) : _();
      })
    );
  }
  var x = !1, k = ((r & uu) !== 0 ? Sa : Rs)(() => (x = !1, _()));
  o && n(k);
  var R = (
    /** @type {Effect} */
    ut
  );
  return (
    /** @type {() => V} */
    (function(T, E) {
      if (arguments.length > 0) {
        const A = E ? n(k) : s && o ? Mt(T) : T;
        return w(k, A), x = !0, c !== void 0 && (c = A), T;
      }
      return Pr && x || (R.f & In) !== 0 ? k.v : n(k);
    })
  );
}
function Pn(e) {
  Ft === null && Xc(), Pa && Ft.l !== null ? Od(Ft).m.push(e) : Tt(() => {
    const t = Gt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Od(e) {
  var t = (
    /** @type {ComponentContextLegacy} */
    e.l
  );
  return t.u ??= { a: [], b: [], m: [] };
}
const Id = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Id);
function Nd(e) {
  const t = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(a, String(o));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function hr(e, t = {}) {
  const r = await fetch(e + Nd(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Xr(e, t) {
  const r = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function bl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Bt = {
  // --- reads
  photos: (e) => hr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => hr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => hr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => hr("/api/triage/counts", { ...bl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => hr("/api/triage/files"),
  screen: (e, t = {}) => hr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => hr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => hr("/api/triage/page", { ...bl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => hr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Xr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Xr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Xr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Xr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Xr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Xr("/api/reveal", { id: e }),
  revealOrigin: (e) => Xr("/api/reveal", { origin: e }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const e = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await e.json().catch(() => ({}));
    if (e.status !== 202 && e.status !== 409)
      throw new Error(`/api/triage/rebuild ${e.status}`);
    return t;
  },
  rebuildStatus: () => hr("/api/triage/rebuild")
};
function jd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Fd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const _l = ["B", "KB", "MB", "GB", "TB"];
function Nn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < _l.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${_l[r]}`;
}
function ht(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Dd, Bd] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Fr(e, t = "long") {
  return (t === "long" ? Dd : Bd).format(zs(e));
}
const qd = new Intl.DateTimeFormat(void 0, { month: "long" }), Wo = new Intl.DateTimeFormat(void 0, { month: "short" }), Hd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), $i = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function zs(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Yd(e) {
  return e ? { name: Wo.format(zs(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Kd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = zs(e);
  return {
    month: Wo.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: $i.format(r)
  };
}
function Ud(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = zs(e), s = e.slice(0, 4), o = Hd.format(a), l = $i.format(a);
  return t && r >= 164 ? [[(r >= 202 ? qd : Wo).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const ec = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], tc = "photos.days";
function Wd() {
  const e = localStorage.getItem(tc);
  return ec.some(({ value: t }) => t === e) ? e : "above";
}
function Gd(e) {
  return localStorage.setItem(tc, e), e;
}
async function yr(e, t) {
  let r;
  try {
    r = await fetch(`/api/import${e}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const wl = 2e3, qn = {
  status: () => yr(""),
  drives: () => yr("/drives"),
  shots: () => yr("/shots"),
  pick: () => yr("/pick", {}),
  scan: (e) => yr("/scan", e === void 0 ? {} : { source: e }),
  add: () => yr("/add", {}),
  stop: () => yr("/stop", {}),
  drop: () => yr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += wl)
      await yr("/choose", { [e]: t.slice(r, r + wl) });
  }
}, bo = (e) => `/api/import/t/${e.s}.webp`, Xd = (e) => `/api/import/p/${e.s}.webp`, Vd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, ys = (e) => Vd[e.hint], nc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", _o = (e) => e ? Fr(e) : "No reliable date";
function Zd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Ls(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const wo = (e, t, r = t + "s") => `${ht(e)} ${e === 1 ? t : r}`, yo = (e, t) => [e && wo(e, "photo"), t && wo(t, "video")].filter(Boolean).join(" and "), xo = "http://www.w3.org/2000/svg", Jr = {
  refThickness: 20,
  refFactor: 1.4,
  refDispersion: 7,
  refFresnelRange: 30,
  refFresnelHardness: 20,
  refFresnelFactor: 20,
  glareRange: 30,
  glareHardness: 20,
  glareFactor: 90,
  glareConvergence: 50,
  glareOppositeFactor: 80,
  glareAngle: -45,
  blurRadius: 1,
  blurEdge: !0,
  tint: { r: 255, g: 255, b: 255, a: 0 },
  tintLight: { r: 255, g: 255, b: 255, a: 0 },
  shadowExpand: 25,
  shadowFactor: 15,
  shadowX: 0,
  shadowY: -10,
  shapeRadius: 80,
  shapeRoundness: 5
}, Er = {
  ...Jr,
  refFactor: 2,
  refFresnelRange: 0,
  glareRange: 14,
  glareHardness: 0,
  glareFactor: 120,
  glareConvergence: 100,
  blurRadius: 2,
  tintLight: { r: 255, g: 255, b: 255, a: 0.13 },
  sheet: { r: 22, g: 22, b: 26, a: 0.42 },
  sheetLight: { r: 255, g: 255, b: 255, a: 0.6 },
  shadowFactor: 50,
  shapeRoundness: 2,
  saturation: 130,
  control: { r: 255, g: 255, b: 255, a: 0.08 },
  controlLight: { r: 255, g: 255, b: 255, a: 0.81 },
  ink: { r: 237, g: 238, b: 242, a: 1 },
  inkLight: { r: 28, g: 28, b: 28, a: 1 },
  tally: { r: 16, g: 16, b: 21, a: 0.32 },
  tallyLight: { r: 255, g: 255, b: 255, a: 0.82 },
  tallyInk: { r: 237, g: 238, b: 242, a: 1 },
  tallyInkLight: { r: 28, g: 28, b: 28, a: 1 },
  tallyHeight: 44,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, Jd = [
  { dark: "tint", light: "tintLight", base: Jr },
  { dark: "sheet", light: "sheetLight", base: Er },
  { dark: "control", light: "controlLight", base: Er },
  { dark: "ink", light: "inkLight", base: Er },
  { dark: "tally", light: "tallyLight", base: Er },
  { dark: "tallyInk", light: "tallyInkLight", base: Er }
], ko = /* @__PURE__ */ new Set();
let Jn = { ...Er };
function Qd() {
  return Jn;
}
function Ys(e) {
  Jn = tf(e), Go();
  for (const t of ko) t(Jn);
  return Jn;
}
function $d(e) {
  return ko.add(e), () => ko.delete(e);
}
function Ya(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function ef(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: on(Ya(e.r, t.r), 0, 255),
    g: on(Ya(e.g, t.g), 0, 255),
    b: on(Ya(e.b, t.b), 0, 255),
    a: on(Ya(e.a, t.a), 0, 1)
  };
}
function tf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Er))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = ef(t[a], s) : r[a] = Ya(t[a], s);
  return r;
}
function Dn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Kt(a, 3)})`;
}
function Kt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function yl(e, t) {
  const r = 0.4 + on(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - on(t, 0, 100) / 100) };
}
function xl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? on(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return on(o ** (0.1 + on(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const nf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function rf(e, t, r) {
  const a = on(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const b = g / u * (Math.PI / 2);
    d.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const v = [], h = (g, b, _, p) => {
    let x = Math.atan2(g, -b);
    x < 0 && (x += Math.PI * 2);
    let k = Math.atan2(p, _);
    k < 0 && (k += Math.PI * 2);
    const R = Kt(xl(k, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Kt(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, b, _] of nf)
    for (let p = 0; p <= u; p++) {
      const [x, k] = d[_ ? u - p : p];
      h(g * (c + x), b * (i + k), g * x ** (a - 1), -b * k ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Kt(xl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Go() {
  const e = Jn, t = document.documentElement.style, r = yl(e.refFresnelRange, e.refFresnelHardness), a = yl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Kt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Kt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dn(e.tint)), t.setProperty("--glass-tint-light", Dn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Dn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Dn(e.control)), t.setProperty("--glass-ctl-light", Dn(e.controlLight)), t.setProperty("--glass-text-dark", Dn(e.ink)), t.setProperty("--glass-text-light", Dn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Dn(e.tally)), t.setProperty("--glass-tint-tally-light", Dn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Dn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Dn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Kt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Kt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Kt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Kt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Kt(e.shadowX)}px ${Kt(-e.shadowY)}px ${Kt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Kt(on(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Kt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Kt(Math.log2(on(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Kt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Kt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Kt(on(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Kt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Kt(a.blur)}px`);
}
function on(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function af(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const sf = 0.75;
function of(e, t, r) {
  const a = e / 2, s = t / 2, o = on(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (h, g) => af(h - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, b = Math.asin(on(g * g, 0, 1)), _ = Math.asin(on(Math.sin(b) / i, 0, 1));
    v[h] = Math.tan(b - _) * c;
  }
  return (h, g) => {
    const b = Math.max(-u(h, g), sf);
    if (b >= c) return null;
    const _ = v[Math.round(b / c * d)];
    if (_ === 0) return null;
    const p = 0.75, x = u(h + p, g) - u(h - p, g), k = u(h, g + p) - u(h, g - p), R = Math.hypot(x, k);
    if (R === 0) return null;
    const T = -_ / R;
    return { dx: x * T, dy: k * T };
  };
}
function lf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let _ = 0; _ < o; _++)
    for (let p = 0; p < s; p++) {
      const x = a((p + 0.5) / r, (_ + 0.5) / r);
      if (!x) continue;
      const k = _ * s + p;
      v[k] = x.dx, h[k] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > g && (g = R);
    }
  const b = g > 0 ? 127 / g : 0;
  for (let _ = 0; _ < d; _++) {
    const p = _ * 4;
    u[p] = 128 + on(Math.round(v[_] * b), -127, 127), u[p + 1] = 128 + on(Math.round(h[_] * b), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const Ks = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Us(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Kt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const cf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ha = null, uf = 0;
function df() {
  if (ha) return ha;
  const e = document.createElementNS(xo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ha = document.createElementNS(xo, "defs"), e.appendChild(ha), document.body.appendChild(e), ha.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${cf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ha;
}
function ln(e) {
  const t = `glass-refract-${++uf}`, r = document.createElementNS(xo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), df().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Jn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Jn.blurEdge ? d : "");
  }
  function h() {
    const T = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return T.endsWith("px") ? { ...Jn, shapeRadius: Number.parseFloat(T) } : Jn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", rf(a, s, h()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const T = h(), E = lf(a, s, o, of(a, s, T)), A = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Us(E.scale * (1 + A), Ks[0], "r") + Us(E.scale, Ks[1], "g") + Us(E.scale * (1 - A), Ks[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const L = getComputedStyle(e).backdropFilter.includes("url(");
    L || (d = "", v()), e.classList.toggle("bends", L), u = i.map((O) => Jn[O]).join(" ");
  }
  function _() {
    c || (c = requestAnimationFrame(() => {
      c = 0, b();
    }));
  }
  const p = new ResizeObserver(([T]) => {
    const E = T.borderBoxSize?.[0], A = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, g(), _());
  });
  p.observe(e);
  let x = null;
  function k() {
    x?.removeEventListener("change", k), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", k), _();
  }
  k();
  const R = $d(() => {
    g(), i.map((T) => Jn[T]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), p.disconnect(), x.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var ff = /* @__PURE__ */ C('<h2 class="svelte-6fjrsh"> </h2>'), hf = /* @__PURE__ */ C("<section><!> <!></section>");
function Xo(e, t) {
  let r = de(t, "title", 3, ""), a = de(t, "middle", 3, !1);
  var s = hf();
  let o;
  var l = f(s);
  {
    var c = (u) => {
      var d = ff(), v = f(d);
      q(() => N(v, r())), S(u, d);
    };
    J(l, (u) => {
      r() && u(c);
    });
  }
  var i = m(l, 2);
  Cs(i, () => t.children), sn(s, (u) => ln?.(u)), q(() => o = Fe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), S(e, s);
}
var vf = /* @__PURE__ */ C('<span class="where svelte-7wjaef"> </span>'), pf = /* @__PURE__ */ yn('<path d="m15 25 6.5 6.5L34 18"></path>'), gf = /* @__PURE__ */ yn('<path d="M24 14v13M24 33.5v.1"></path>'), mf = /* @__PURE__ */ C(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), bf = /* @__PURE__ */ C(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), _f = /* @__PURE__ */ C('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), wf = /* @__PURE__ */ C('<li class="dim svelte-7wjaef"> </li>'), yf = /* @__PURE__ */ C('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), xf = /* @__PURE__ */ C('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), kf = /* @__PURE__ */ C('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Sf(e, t) {
  yt(t, !0);
  const r = (c) => {
    var i = vf(), u = f(i);
    q(
      (d) => {
        ae(i, "title", t.batch.source), N(u, d);
      },
      [() => Ls(t.batch.source)]
    ), S(c, i);
  }, a = /* @__PURE__ */ B(() => t.batch.summary), s = /* @__PURE__ */ B(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ B(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ B(() => [
    [
      "Added",
      yo(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Nn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && ht(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && ht(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && ht(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && ht(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && ht(n(s))
    ]
  ].filter((c) => c[1]));
  Xo(e, {
    middle: !0,
    children: (c, i) => {
      var u = kf(), d = Je(u);
      let v;
      var h = m(f(d));
      {
        var g = (O) => {
          var P = pf();
          S(O, P);
        }, b = (O) => {
          var P = gf();
          S(O, P);
        };
        J(h, (O) => {
          n(a).complete ? O(g) : O(b, -1);
        });
      }
      var _ = m(d, 2);
      {
        var p = (O) => {
          var P = mf(), F = m(Je(P), 2), I = m(f(F));
          r(I), S(O, P);
        }, x = (O) => {
          var P = bf(), F = m(Je(P), 2), I = f(F);
          r(I), S(O, P);
        }, k = (O) => {
          var P = yf(), F = m(Je(P), 2), I = f(F), j = m(I);
          r(j);
          var W = m(j), Z = m(F, 2), me = f(Z);
          it(me, 17, () => n(a).problems, (ee) => ee.name + ee.why, (ee, ke) => {
            var pe = _f(), ce = f(pe), Ee = f(ce), G = m(ce, 2), he = f(G);
            q(() => {
              N(Ee, n(ke).name), N(he, n(ke).why);
            }), S(ee, pe);
          });
          var ne = m(me, 2);
          {
            var fe = (ee) => {
              var ke = wf(), pe = f(ke);
              q((ce) => N(pe, `and ${ce ?? ""} more`), [
                () => ht(n(a).problem_count - n(a).problems.length)
              ]), S(ee, ke);
            };
            J(ne, (ee) => {
              n(a).problem_count > n(a).problems.length && ee(fe);
            });
          }
          q(
            (ee) => {
              N(I, `${ee ?? ""} in `), N(W, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => wo(n(a).problem_count, "file")]
          ), S(O, P);
        };
        J(_, (O) => {
          n(a).complete ? O(p) : n(a).checked ? O(k, -1) : O(x, 1);
        });
      }
      var R = m(_, 2);
      it(R, 21, () => n(l), ([O, P]) => O, (O, P) => {
        var F = /* @__PURE__ */ B(() => ta(n(P), 2));
        let I = () => n(F)[0], j = () => n(F)[1];
        var W = xf(), Z = f(W), me = f(Z), ne = m(Z), fe = f(ne);
        q(() => {
          N(me, I()), N(fe, j());
        }), S(O, W);
      });
      var T = m(R, 2), E = f(T), A = m(E, 2), L = f(A);
      q(() => {
        v = Fe(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), N(L, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), V("click", E, function(...O) {
        t.onread?.apply(this, O);
      }), V("click", A, () => {
        t.onread(), location.assign("/");
      }), S(c, u);
    },
    $$slots: { default: !0 }
  }), xt();
}
Rt(["click"]);
const Ef = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function rc(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), r = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = Fa(s), l = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = Ef[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = Fa(d)[Fa(d).indexOf(t) + u];
    else if (d) {
      const v = Fa(d);
      c = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], g = h ? Fa(h) : [];
      c = g.find((b) => b.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Fa(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function xs(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ks(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Mf = /* @__PURE__ */ C('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Tf = /* @__PURE__ */ C('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ac(e, t) {
  yt(t, !0);
  let r = de(t, "items", 19, () => []), a = de(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  Tt(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), Pn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function c(d) {
    a()(), d.run();
  }
  var i = Tf();
  zt("pointerdown", fn, (d) => n(s) && !n(s).contains(d.target) && a()()), zt("scroll", fn, () => a()()), zt("blur", fn, () => a()()), zt("keydown", fn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  it(i, 21, r, (d) => d.label, (d, v) => {
    var h = Mf(), g = f(h), b = f(g);
    q(() => N(b, n(v).label)), V("click", h, () => c(n(v))), S(d, h);
  }), wn(i, (d) => w(s, d), () => n(s)), sn(i, (d) => ln?.(d)), q(() => u = Et(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), V("keydown", i, function(...d) {
    rc?.apply(this, d);
  }), V("contextmenu", i, (d) => d.preventDefault()), Yr(1, i, () => xs, () => ({ duration: 140 })), Yr(2, i, () => xs, () => ({ duration: 90 })), S(e, i), xt();
}
Rt(["keydown", "contextmenu", "click"]);
var Af = /* @__PURE__ */ C('<button class="menu svelte-boz1c"> </button>'), Rf = /* @__PURE__ */ C('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Ws(e, t) {
  yt(t, !0);
  let r = de(t, "no", 3, "Keep reviewing"), a = de(t, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  Tt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Rf(), l = f(o), c = f(l), i = f(c), u = m(c, 2);
  Cs(u, () => t.children);
  var d = m(u, 2), v = f(d);
  {
    var h = (p) => {
      var x = Af(), k = f(x);
      q(() => N(k, r())), V("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), S(p, x);
    };
    J(v, (p) => {
      r() && p(h);
    });
  }
  var g = m(v, 2);
  let b;
  var _ = f(g);
  sn(o, (p) => ln?.(p)), wn(o, (p) => w(s, p), () => n(s)), q(() => {
    ae(o, "aria-label", t.title), N(i, t.title), b = Fe(g, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), N(_, t.yes);
  }), zt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), V("click", o, (p) => p.target === n(s) && t.onno()), V("keydown", o, (p) => p.stopPropagation()), V("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), S(e, o), xt();
}
Rt(["click", "keydown"]);
const Vr = 236, Pf = 300, ma = 6, ds = 8, So = 12, Cf = 42, kl = 58, sc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function oc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: nc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function zf(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Sl(r, s, a, t)), s = [];
  }, l = oc(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: c, top: a, height: kl, indices: u }), a += kl;
    for (const d of i) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Zr([v], t) < Vr * 0.8) {
        o();
        const b = [[]];
        for (const p of d.items)
          Zr([{ unit: d, items: b.at(-1) }], t) <= Vr && b.push([]), b.at(-1).push(p);
        const _ = Zr([{ unit: d, items: b[0] }], t);
        b.forEach((p, x) => {
          const k = x === b.length - 1;
          a = Sl(r, [{ unit: d, items: p, first: !x, last: k }], a, t, _);
        });
        continue;
      }
      const h = Zr(s, t), g = Zr([...s, v], t);
      s.length && g < Vr && Vr / g > h / Vr && o(), s.push(v), Zr(s, t) <= Vr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const wa = (e) => e.unit.items.length > 1;
function lc(e, t) {
  return wa(e) || wa(t) ? So : ma;
}
function Zr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= ma * (s.items.length - 1) + (wa(s) ? ds * 2 : 0), o && (r -= lc(e[o - 1], s));
    for (const l of s.items) a += sc(l);
  }), a ? r / a : 1 / 0;
}
function Sl(e, t, r, a, s = 0) {
  const o = Zr(t, a), l = s ? Math.min(o, s) : o <= Pf ? o : Vr, c = Math.round(l), i = t.some(wa), { first: u, last: d } = t[0], v = i && u ? Cf : 0, h = d ? ds : ma;
  i && e.at(-1)?.panels?.length === 0 && (r += So - ma);
  const g = [], b = [];
  let _ = 0;
  t.forEach((x, k) => {
    k && (_ += lc(t[k - 1], x));
    const R = Math.round(_);
    if (wa(x) && (_ += ds), x.items.forEach((T, E) => {
      E && (_ += ma);
      const A = Math.round(_);
      _ += sc(T) * l, g.push({ index: T.index, twin: T.twin, x: A, y: v, w: Math.round(_) - A, h: c });
    }), wa(x)) {
      _ += ds;
      const { g: T, size: E } = x.unit, A = s ? a : Math.round(_) - R;
      b.push({ g: T, size: E, x: R, w: A, h: v + c + h, label: u, last: d });
    }
  });
  const p = v + c + (i ? h : 0);
  return e.push({ top: r, height: p, tiles: g, panels: b }), r + p + (i ? d ? So : 0 : ma);
}
function Lf(e, t, r) {
  const a = e.filter((i) => i.tiles).map((i) => i.tiles.filter((u) => u.index !== void 0)).filter((i) => i.length), s = a.findIndex((i) => i.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const i = a.flat(), u = i.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return i[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((i) => i.index === t), c = (i) => i.x + i.w / 2;
  return o.reduce(
    (i, u) => Math.abs(c(u) - c(l)) < Math.abs(c(i) - c(l)) ? u : i
  ).index;
}
function Of(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Gs(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const fs = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function ic(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const If = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function El(e, t, r, a = ic(t)) {
  const s = t.filter((l) => fs[e].has(l, a, r)), o = oc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function Nf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function cc(e) {
  try {
    const t = Uint8Array.from(atob(e), (j) => j.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, h = Math.max(3, v ? i ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : i ? 5 : 7);
    let b = i ? 6 : 5, _ = 0;
    const p = (j, W, Z) => {
      const me = [];
      for (let ne = 0; ne < W; ne++)
        for (let fe = ne ? 0 : 1; fe * W < j * (W - ne); fe++) {
          const ee = t[b + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          me.push((ee / 7.5 - 1) * Z);
        }
      return me;
    }, x = p(h, g, c), k = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), T = h / g, E = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), A = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), L = document.createElement("canvas");
    L.width = E, L.height = A;
    const O = L.getContext("2d", { willReadFrequently: !0 }), P = O.createImageData(E, A), F = [], I = [];
    for (let j = 0, W = 0; j < A; j++)
      for (let Z = 0; Z < E; Z++, W += 4) {
        let me = s, ne = o, fe = l;
        for (let ce = 0; ce < h; ce++) F[ce] = Math.cos(Math.PI / E * (Z + 0.5) * ce);
        for (let ce = 0; ce < g; ce++) I[ce] = Math.cos(Math.PI / A * (j + 0.5) * ce);
        for (let ce = 0, Ee = 0; ce < g; ce++)
          for (let G = ce ? 0 : 1; G * g < h * (g - ce); G++, Ee++)
            me += x[Ee] * F[G] * I[ce] * 2;
        for (let ce = 0, Ee = 0; ce < 3; ce++)
          for (let G = ce ? 0 : 1; G < 3 - ce; G++, Ee++) {
            const he = F[G] * I[ce] * 2;
            ne += k[Ee] * he, fe += R[Ee] * he;
          }
        const ee = me - 2 / 3 * ne, ke = (3 * me - ee + fe) / 2, pe = ke - fe;
        P.data[W] = Math.max(0, Math.min(255, Math.round(255 * ke))), P.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * pe))), P.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), P.data[W + 3] = 255;
      }
    return O.putImageData(P, 0, 0), L.toDataURL();
  } catch {
    return null;
  }
}
var jf = /* @__PURE__ */ C("<span> </span>"), Ff = /* @__PURE__ */ C('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Df = /* @__PURE__ */ C('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Bf(e, t) {
  yt(t, !0);
  const r = /* @__PURE__ */ B(() => [
    t.best && "Best",
    ys(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Df();
  let s, o;
  var l = f(a), c = f(l), i = m(l, 2);
  it(i, 20, () => n(r), (g) => g, (g, b) => {
    var _ = jf();
    let p;
    var x = f(_);
    q(
      (k) => {
        p = Fe(_, 1, "svelte-1q5l86f", null, p, k), N(x, b);
      },
      [
        () => ({ best: b === "Best", hint: b === ys(t.shot) })
      ]
    ), S(g, _);
  });
  var u = m(i, 2), d = f(u);
  {
    var v = (g) => {
      var b = an("Discard");
      S(g, b);
    }, h = (g) => {
      var b = Ff(), _ = Je(b), p = f(_);
      q(() => N(p, t.shot.old ? "Turned down before" : "Discarded")), S(g, b);
    };
    J(d, (g) => {
      t.kept ? g(v) : g(h, -1);
    });
  }
  q(
    (g, b) => {
      s = Fe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ae(a, "data-shot", t.shot.s), ae(a, "data-at", t.box.index), o = Et(a, "", o, g), ae(l, "aria-label", t.shot.files[0]), ae(c, "src", b), ae(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${cc(t.shot.th)})` : null
      }),
      () => bo(t.shot)
    ]
  ), V("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), V("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), V("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), S(e, a), xt();
}
Rt(["contextmenu", "click"]);
const uc = "photos.theme", dc = "dark";
function fc() {
  return document.documentElement.dataset.theme === "light" ? "light" : dc;
}
function qf() {
  const e = localStorage.getItem(uc), t = e === "dark" || e === "light" ? e : dc;
  return document.documentElement.dataset.theme = t, t;
}
function hc(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(uc, e), e;
}
var Hf = /* @__PURE__ */ yn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Yf = /* @__PURE__ */ yn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Kf = /* @__PURE__ */ C('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Eo(e, t) {
  yt(t, !0);
  let r = /* @__PURE__ */ $(Mt(fc()));
  const a = /* @__PURE__ */ B(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Kf(), o = f(s), l = f(o);
  {
    var c = (u) => {
      var d = Hf();
      S(u, d);
    }, i = (u) => {
      var d = Yf();
      S(u, d);
    };
    J(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  q(() => {
    ae(s, "title", n(a)), ae(s, "aria-label", n(a));
  }), V("click", s, () => w(r, hc(n(r) === "dark" ? "light" : "dark"), !0)), S(e, s), xt();
}
Rt(["click"]);
var Uf = /* @__PURE__ */ C('<h1 class="svelte-1i8pk67">Add photos</h1>'), Wf = /* @__PURE__ */ C('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function vc(e, t) {
  yt(t, !0);
  let r = de(t, "children", 3, void 0), a = de(t, "wide", 3, !1), s = de(t, "height", 15, 0);
  var o = Wf();
  let l;
  var c = f(o), i = f(c), u = f(i), d = m(i, 2), v = f(d);
  {
    var h = (p) => {
      var x = On(), k = Je(x);
      Cs(k, r), S(p, x);
    }, g = (p) => {
      var x = Uf();
      S(p, x);
    };
    J(v, (p) => {
      r() ? p(h) : p(g, -1);
    });
  }
  var b = m(d, 2), _ = f(b);
  Eo(_, {}), sn(c, (p) => ln?.(p)), za(() => Kr(c, "clientHeight", s)), q(() => l = Fe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), V("click", u, () => location.assign("/")), S(e, o), xt();
}
Rt(["click"]);
var Gf = /* @__PURE__ */ C('<span class="hint svelte-nogjv9"> </span>'), Xf = /* @__PURE__ */ C('<img alt="" decoding="sync" draggable="false"/>'), Vf = /* @__PURE__ */ C('<figcaption class="svelte-nogjv9">New</figcaption>'), Zf = /* @__PURE__ */ C('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Jf = /* @__PURE__ */ C('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Qf = /* @__PURE__ */ C('<span class="best svelte-nogjv9">Best</span> ', 1), $f = /* @__PURE__ */ C('<span class="which svelte-nogjv9"><!> alike</span>'), eh = /* @__PURE__ */ C('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), th = /* @__PURE__ */ C('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function nh(e, t) {
  yt(t, !0);
  const r = 15, a = /* @__PURE__ */ B(() => t.members[t.index]), s = /* @__PURE__ */ B(() => n(a).twin ?? t.group.find((Q) => Q.twin)?.twin), o = /* @__PURE__ */ B(() => {
    const Q = t.members.findIndex((He) => He.g === n(a).g), Ce = t.members.filter((He) => He.g === n(a).g).length, Xe = Ce > r ? t.index : Q + Math.floor((Ce - 1) / 2), nt = Math.max(0, Math.min(Xe - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(nt, nt + r).map((He, Ie) => ({ item: He, at: nt + Ie }));
  }), l = /* @__PURE__ */ B(() => t.members.map((Q, Ce) => ({ item: Q, at: Ce })).filter(({ item: Q, at: Ce }) => Math.abs(Ce - t.index) < 2 || Q.g === n(a).g && Math.abs(Ce - t.index) < 12));
  let c = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(0);
  function u(Q) {
    if (!Q.w || !Q.h) return { w: n(c), h: n(i) };
    const Ce = Math.min(n(c) / Q.w, n(i) / Q.h);
    return { w: Math.round(Q.w * Ce), h: Math.round(Q.h * Ce) };
  }
  let d = /* @__PURE__ */ $(null);
  Tt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ $(null);
  Tt(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = th(), g = f(h), b = f(g), _ = f(b), p = m(b, 2), x = f(p), k = m(p, 2);
  {
    var R = (Q) => {
      var Ce = Gf(), Xe = f(Ce);
      q((nt) => N(Xe, nt), [() => ys(n(a))]), S(Q, Ce);
    }, T = /* @__PURE__ */ B(() => ys(n(a)));
    J(k, (Q) => {
      n(T) && Q(R);
    });
  }
  var E = m(k, 4), A = f(E), L = m(E, 2);
  sn(L, (Q) => ln?.(Q));
  var O = m(g, 2), P = f(O);
  sn(P, (Q) => ln?.(Q));
  var F = m(P, 2);
  let I;
  var j = f(F);
  it(j, 21, () => n(l), ({ item: Q, at: Ce }) => Q.s, (Q, Ce) => {
    let Xe = () => n(Ce).item, nt = () => n(Ce).at;
    const He = /* @__PURE__ */ B(() => u(Xe()));
    var Ie = Xf();
    let Ue, tt;
    q(
      (be, Le) => {
        ae(Ie, "src", be), Ue = Fe(Ie, 1, "svelte-nogjv9", null, Ue, { now: nt() === t.index }), tt = Et(Ie, "", tt, Le);
      },
      [
        () => Xd(Xe()),
        () => ({
          width: `${n(He).w ?? ""}px`,
          height: `${n(He).h ?? ""}px`,
          "background-image": `url(${bo(Xe()) ?? ""})`
        })
      ]
    ), S(Q, Ie);
  });
  var W = m(j, 2);
  {
    var Z = (Q) => {
      var Ce = Vf();
      S(Q, Ce);
    };
    J(W, (Q) => {
      n(s) && Q(Z);
    });
  }
  var me = m(F, 2);
  {
    var ne = (Q) => {
      const Ce = /* @__PURE__ */ B(() => u(n(s)));
      var Xe = Zf(), nt = f(Xe), He = f(nt);
      let Ie;
      var Ue = m(nt, 2), tt = f(Ue);
      q(
        (be) => {
          ae(He, "src", `/d/${n(s).s ?? ""}.webp`), Ie = Et(He, "", Ie, {
            width: `${n(Ce).w ?? ""}px`,
            height: `${n(Ce).h ?? ""}px`
          }), N(tt, `Already in your library${be ?? ""}`);
        },
        [
          () => n(s).t ? `, ${_o(n(s).t.slice(0, 10))}` : ""
        ]
      ), S(Q, Xe);
    };
    J(me, (Q) => {
      n(s) && Q(ne);
    });
  }
  var fe = m(me, 2);
  sn(fe, (Q) => ln?.(Q));
  var ee = m(O, 2), ke = f(ee);
  it(ke, 21, () => n(o), ({ item: Q, at: Ce }) => Q.s, (Q, Ce) => {
    let Xe = () => n(Ce).item, nt = () => n(Ce).at;
    var He = Jf();
    let Ie;
    var Ue = f(He);
    q(
      (tt) => {
        Ie = Fe(He, 1, "small svelte-nogjv9", null, Ie, {
          now: nt() === t.index,
          out: !t.kept[Xe().s],
          linked: nt() > 0 && t.members[nt() - 1].g === Xe().g
        }), ae(He, "aria-label", Xe().files[0]), ae(Ue, "src", tt);
      },
      [() => bo(Xe())]
    ), V("click", He, () => t.ongo(nt() - t.index)), S(Q, He);
  }), wn(ke, (Q) => w(v, Q), () => n(v));
  var pe = m(ke, 2), ce = f(pe);
  {
    var Ee = (Q) => {
      var Ce = $f(), Xe = f(Ce);
      {
        var nt = (Ie) => {
          var Ue = Qf(), tt = m(Je(Ue));
          q(() => N(tt, ` of ${t.group.length ?? ""}`)), S(Ie, Ue);
        }, He = (Ie) => {
          var Ue = an();
          q((tt) => N(Ue, `${tt ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), S(Ie, Ue);
        };
        J(Xe, (Ie) => {
          t.best ? Ie(nt) : Ie(He, -1);
        });
      }
      S(Q, Ce);
    };
    J(ce, (Q) => {
      t.group.length > 1 && Q(Ee);
    });
  }
  var G = m(ce, 2);
  let he;
  var Ae = f(G), se = m(G, 2), Se = f(se), qe = m(Se), Ze = f(qe), _e = m(se, 2);
  {
    var ze = (Q) => {
      var Ce = eh();
      V("click", Ce, function(...Xe) {
        t.onbest?.apply(this, Xe);
      }), S(Q, Ce);
    };
    J(_e, (Q) => {
      t.group.length > 1 && Q(ze);
    });
  }
  sn(pe, (Q) => ln?.(Q)), wn(h, (Q) => w(d, Q), () => n(d)), q(
    (Q, Ce, Xe, nt) => {
      ae(h, "aria-label", n(a).files[0]), N(_, Q), N(x, `${Ce ?? ""}${Xe ?? ""} · ${nt ?? ""}`), N(A, `${t.index + 1} of ${t.members.length ?? ""}`), P.disabled = t.index === 0, I = Fe(F, 1, "svelte-nogjv9", null, I, { out: !t.kept[n(a).s] }), fe.disabled = t.index === t.members.length - 1, he = Fe(G, 1, "state svelte-nogjv9", null, he, { gone: !t.kept[n(a).s] }), N(Ae, t.kept[n(a).s] ? "Keeping" : "Discarded"), N(Se, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), N(Ze, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => _o(nc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Nn(n(a).bytes)
    ]
  ), zt("cancel", h, (Q) => {
    Q.preventDefault(), t.onclose();
  }), zt("wheel", h, (Q) => Q.preventDefault()), V("click", L, function(...Q) {
    t.onclose?.apply(this, Q);
  }), V("click", P, () => t.ongo(-1)), Kr(j, "clientWidth", (Q) => w(c, Q)), Kr(j, "clientHeight", (Q) => w(i, Q)), V("click", fe, () => t.ongo(1)), V("click", se, function(...Q) {
    t.onflip?.apply(this, Q);
  }), S(e, h), xt();
}
Rt(["click"]);
var rh = /* @__PURE__ */ C('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ah = /* @__PURE__ */ C('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), sh = /* @__PURE__ */ C('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), oh = /* @__PURE__ */ C("<div><!></div>"), lh = /* @__PURE__ */ C('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), ih = /* @__PURE__ */ C('<div class="row svelte-1bn1j5r"><!> <!></div>'), ch = /* @__PURE__ */ C('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), uh = /* @__PURE__ */ C('<p class="empty svelte-1bn1j5r"> </p>'), dh = /* @__PURE__ */ C('<p class="error svelte-1bn1j5r" role="alert"> </p>'), fh = /* @__PURE__ */ C('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Ml = /* @__PURE__ */ C("<li> </li>"), hh = /* @__PURE__ */ C('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), vh = /* @__PURE__ */ C("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), ph = /* @__PURE__ */ C('<kbd class="svelte-1bn1j5r"> </kbd>'), gh = /* @__PURE__ */ C('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), mh = /* @__PURE__ */ C('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), bh = /* @__PURE__ */ C('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function _h(e, t) {
  yt(t, !0);
  let r = de(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Mt({})), l = /* @__PURE__ */ $(!1), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ $(!1), b = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ $([]), p = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ $(0), k = /* @__PURE__ */ $(0), R = /* @__PURE__ */ $(800), T = /* @__PURE__ */ $(56);
  const E = /* @__PURE__ */ B(() => ic(n(s))), A = /* @__PURE__ */ B(() => new Set([...n(E).values()].filter((D) => D.length > 1).map((D) => Gs(D).s))), L = /* @__PURE__ */ B(() => zf(n(u), n(x))), O = /* @__PURE__ */ B(() => n(L).rows.filter((D) => D.top + D.height > n(k) - a && D.top < n(k) + n(R) + a)), P = /* @__PURE__ */ B(() => {
    const D = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const Y of n(s))
      n(o)[Y.s] ? (D.keeping += 1, D.bytes += Y.bytes, Y.k === "video" && (D.videos += 1)) : Y.old || (D.discarding += 1);
    return D;
  }), F = /* @__PURE__ */ B(() => yo(n(P).keeping - n(P).videos, n(P).videos)), I = /* @__PURE__ */ B(() => Object.keys(fs).map((D) => [
    D,
    n(s).reduce((Y, ge) => Y + (fs[D].has(ge, n(E), n(o)) ? 1 : 0), 0)
  ]));
  async function j() {
    try {
      w(s, If((await qn.shots()).shots)), w(o, Object.fromEntries(n(s).map((D) => [D.s, D.keep])), !0), n(l) ? w(u, El(n(i), n(s), n(o))) : await ne(Z.view ?? n(i)), w(l, !0);
    } catch (D) {
      w(c, D.message, !0);
    }
  }
  const W = "photos.import.places";
  let Z = {};
  const me = () => {
    n(l) && (Z = {
      ...Z,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(Z)));
  };
  Pn(() => {
    const D = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    D.of === t.batch.created_at && (Z = D), j();
  });
  async function ne(D) {
    me();
    const Y = D === n(i) && n(l) ? 0 : Z[D] ?? 0;
    w(i, D, !0), w(u, El(D, n(s), n(o), n(E))), w(d, 0), w(v, h = !1, !0), await Hr(), scrollTo(0, Y);
  }
  let fe = Promise.resolve();
  function ee(D) {
    for (const [Y, ge] of D) n(o)[Y] = ge;
    fe = fe.then(async () => {
      try {
        for (const Y of [!0, !1]) {
          const ge = D.filter((Re) => Re[1] === Y).map((Re) => Re[0]);
          ge.length && await qn.choose(Y ? "keep" : "discard", ge);
        }
        w(c, "");
      } catch (Y) {
        await j(), w(c, `That was not saved. ${Y.message}`);
      }
    });
  }
  function ke(D) {
    const Y = D.filter(([ge, Re]) => n(o)[ge.s] !== Re).map(([ge, Re]) => [ge.s, Re]);
    return Y.length ? (w(_, [
      ...n(_),
      Y.map(([ge, Re]) => [ge, !Re])
    ]), ee(Y), !0) : !1;
  }
  function pe() {
    const D = n(_).at(-1);
    if (!D) return;
    w(_, n(_).slice(0, -1)), ee(D);
    const Y = n(u).findIndex((ge) => ge.s === D[0][0]);
    Y >= 0 && Ae(Y);
  }
  const ce = (D, Y) => ke(n(E).get(D).map((ge) => [ge, Y]));
  function Ee(D) {
    const Y = Gs(n(E).get(D));
    ke(n(E).get(D).map((ge) => [ge, ge === Y])), n(g) && n(u).includes(Y) && Ae(n(u).indexOf(Y));
  }
  function G(D) {
    w(d, D, !0), h = w(g, !0);
  }
  function he(D) {
    const Y = [
      { label: "Open", run: () => G(n(u).indexOf(D)) },
      {
        label: n(o)[D.s] ? "Discard" : "Keep",
        run: () => ke([[D, !n(o)[D.s]]])
      }
    ];
    return n(E).get(D.g).length < 2 ? Y : [
      ...Y,
      {
        label: "Keep only the best alike",
        run: () => Ee(D.g)
      },
      { label: "Keep all alike", run: () => ce(D.g, !0) },
      { label: "Discard all alike", run: () => ce(D.g, !1) }
    ];
  }
  async function Ae(D) {
    w(d, Math.min(Math.max(D, 0), n(u).length - 1), !0), w(v, h = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Hr();
    const Y = se(n(d));
    if (!Y) return;
    const ge = n(T) + 30;
    Y.top < scrollY ? scrollTo({ top: Y.top - 12 }) : Y.top + Y.height + ge > scrollY + innerHeight - 90 && scrollTo({ top: Y.top + Y.height + ge - innerHeight + 90 });
  }
  const se = (D) => n(L).rows.find((Y) => Y.tiles?.some((ge) => ge.index === D));
  function Se() {
    const D = se(n(d)), Y = D && D.top + n(T) + 30 - scrollY;
    return h && D && Y + D.height > n(T) && Y < innerHeight;
  }
  function qe(D) {
    if (!D.movementX && !D.movementY) return;
    const Y = D.target.closest("[data-shot]");
    Y && (w(d, Number(Y.dataset.at), !0), h = !0, w(v, !1));
  }
  function Ze(D) {
    if (n(b) || n(p) || !n(u).length || D.altKey || D.metaKey) return;
    const Y = D.key.length === 1 ? D.key.toLowerCase() : D.key, ge = n(u)[n(d)];
    if (D.ctrlKey) {
      if (Y !== "z") return;
      pe();
    } else if (Y === "Escape") w(g, !1);
    else if (Y === "?") w(b, "keys");
    else if (Y === "u") pe();
    else {
      if ((Y === "Enter" || Y === " ") && D.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (_e.has(Y)) {
        if (!n(g) && !Se()) Ae(Q());
        else if (n(g) && (Y === "ArrowUp" || Y === "ArrowDown"))
          Ae(Of(n(u), n(d), Y === "ArrowDown" ? 1 : -1));
        else if (Y.startsWith("Arrow")) Ae(Lf(n(L).rows, n(d), Y));
        else if (Y === "Enter" || Y === " ")
          w(g, !n(g)), w(v, !0);
        else if (Y === "a") ce(ge.g, !0);
        else if (Y === "b") Ee(ge.g);
        else if (Y === "k") ke([[ge, !0]]);
        else if ((Y === "x" || Y === "Delete") && D.shiftKey) ce(ge.g, !1);
        else if (Y === "x" || Y === "Delete") {
          const Re = n(o)[ge.s];
          ke([[ge, !Re]]), Re && n(g) && Ae(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !D.ctrlKey && Y.length === 1 && w(v, h, !0), D.preventDefault();
  }
  const _e = /* @__PURE__ */ new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Enter",
    " ",
    "a",
    "b",
    "k",
    "x",
    "Delete"
  ]);
  function ze(D) {
    const Y = D.filter((ge) => n(u)[ge].k === "video").length;
    return yo(D.length - Y, Y);
  }
  function Q() {
    return n(L).rows.find((Y) => Y.tiles?.some((ge) => ge.index !== void 0) && Y.top >= scrollY)?.tiles.find((Y) => Y.index !== void 0).index ?? 0;
  }
  function Ce(D) {
    const Y = n(E).get(D.g), ge = Y.filter((Oe) => n(o)[Oe.s]), Re = D.size < Y.length ? `${D.size} of ${Y.length} alike` : `${Y.length} alike`;
    return {
      several: Y.length > 1,
      says: Y.length > 1 ? Re : "Like one you have",
      twin: Y.length > 1 && Y.some((Oe) => Oe.twin) ? "and like one you have" : "",
      keeping: ge.length < Y.length ? `keeping ${ge.length ? ht(ge.length) : "none"}` : "",
      best: ge.length === 1 && ge[0] === Gs(Y),
      all: ge.length === Y.length,
      none: !ge.length
    };
  }
  var Xe = bh();
  zt("keydown", fn, Ze), zt("pagehide", fn, me);
  var nt = Je(Xe);
  vc(nt, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(D) {
      w(T, D, !0);
    },
    children: (D, Y) => {
      var ge = On(), Re = Je(ge);
      it(Re, 17, () => n(I), ([Oe, K]) => Oe, (Oe, K) => {
        var le = /* @__PURE__ */ B(() => ta(n(K), 2));
        let ve = () => n(le)[0], Ne = () => n(le)[1];
        var X = On(), we = Je(X);
        {
          var Me = (Te) => {
            var je = rh();
            let De;
            var rt = f(je), $e = m(rt), Qe = f($e);
            q(
              (te) => {
                De = Fe(je, 1, "menu", null, De, { on: n(i) === ve() }), ae(je, "aria-pressed", n(i) === ve()), N(rt, `${fs[ve()].label ?? ""} `), N(Qe, te);
              },
              [() => ht(Ne())]
            ), V("click", je, () => ne(ve())), S(Te, je);
          };
          J(we, (Te) => {
            (Ne() || ve() === "all" || ve() === n(i)) && Te(Me);
          });
        }
        S(Oe, X);
      }), S(D, ge);
    },
    $$slots: { default: !0 }
  });
  var He = m(nt, 2);
  let Ie;
  var Ue = f(He);
  let tt;
  it(Ue, 21, () => n(O), (D) => D.top, (D, Y) => {
    var ge = On(), Re = Je(ge);
    {
      var Oe = (le) => {
        var ve = ih();
        let Ne;
        var X = f(ve);
        it(X, 17, () => n(Y).panels, (Me) => Me.x, (Me, Te) => {
          var je = oh();
          let De, rt;
          var $e = f(je);
          {
            var Qe = (te) => {
              const Ke = /* @__PURE__ */ B(() => Ce(n(Te)));
              var ot = sh(), pt = Je(ot), Pt = f(pt), It = f(Pt), Dt = m(Pt, 2);
              {
                var Xt = (Lt) => {
                  var nn = an();
                  q((oe) => N(nn, oe), [
                    () => [n(Ke).twin, n(Ke).keeping].filter(Boolean).join(", ")
                  ]), S(Lt, nn);
                };
                J(Dt, (Lt) => {
                  n(Te).w > 480 && Lt(Xt);
                });
              }
              var Vt = m(pt, 2);
              {
                var Ht = (Lt) => {
                  var nn = ah(), oe = Je(nn), Pe = m(oe, 2), Be = m(Pe, 2);
                  q(() => {
                    oe.disabled = n(Ke).best, Pe.disabled = n(Ke).all, Be.disabled = n(Ke).none;
                  }), V("click", oe, () => Ee(n(Te).g)), V("click", Pe, () => ce(n(Te).g, !0)), V("click", Be, () => ce(n(Te).g, !1)), S(Lt, nn);
                };
                J(Vt, (Lt) => {
                  n(Ke).several && Lt(Ht);
                });
              }
              q(() => N(It, n(Ke).says)), S(te, ot);
            };
            J($e, (te) => {
              n(Te).label && te(Qe);
            });
          }
          q(() => {
            De = Fe(je, 1, "panel svelte-1bn1j5r", null, De, { first: n(Te).label, last: n(Te).last }), rt = Et(je, "", rt, {
              left: `${n(Te).x ?? ""}px`,
              width: `${n(Te).w ?? ""}px`,
              height: `${n(Te).h ?? ""}px`
            });
          }), S(Me, je);
        });
        var we = m(X, 2);
        it(we, 17, () => n(Y).tiles, (Me) => Me.twin ? `twin ${Me.x}` : n(u)[Me.index].s, (Me, Te) => {
          var je = On(), De = Je(je);
          {
            var rt = (Qe) => {
              var te = lh();
              let Ke;
              var ot = f(te);
              q(() => {
                Ke = Et(te, "", Ke, {
                  left: `${n(Te).x ?? ""}px`,
                  top: `${n(Te).y ?? ""}px`,
                  width: `${n(Te).w ?? ""}px`,
                  height: `${n(Te).h ?? ""}px`
                }), ae(ot, "src", `/t/${n(Te).twin.s ?? ""}.webp`);
              }), S(Qe, te);
            }, $e = (Qe) => {
              const te = /* @__PURE__ */ B(() => n(u)[n(Te).index]);
              {
                let Ke = /* @__PURE__ */ B(() => n(A).has(n(te).s)), ot = /* @__PURE__ */ B(() => n(v) && n(d) === n(Te).index);
                Bf(Qe, {
                  get shot() {
                    return n(te);
                  },
                  get box() {
                    return n(Te);
                  },
                  get kept() {
                    return n(o)[n(te).s];
                  },
                  get best() {
                    return n(Ke);
                  },
                  get focused() {
                    return n(ot);
                  },
                  onopen: () => G(n(Te).index),
                  onflip: () => ke([[n(te), !n(o)[n(te).s]]]),
                  onmenu: (pt) => {
                    pt.preventDefault(), w(d, n(Te).index, !0), w(p, { x: pt.clientX, y: pt.clientY, shot: n(te) });
                  }
                });
              }
            };
            J(De, (Qe) => {
              n(Te).twin ? Qe(rt) : Qe($e, -1);
            });
          }
          S(Me, je);
        }), q(() => Ne = Et(ve, "", Ne, {
          top: `${n(Y).top ?? ""}px`,
          height: `${n(Y).height ?? ""}px`
        })), S(le, ve);
      }, K = (le) => {
        var ve = ch();
        let Ne;
        var X = f(ve), we = m(X), Me = f(we);
        q(
          (Te, je) => {
            Ne = Et(ve, "", Ne, { top: `${n(Y).top ?? ""}px` }), N(X, `${Te ?? ""} `), N(Me, je);
          },
          [
            () => _o(n(Y).day),
            () => ze(n(Y).indices)
          ]
        ), S(le, ve);
      };
      J(Re, (le) => {
        n(Y).tiles ? le(Oe) : le(K, -1);
      });
    }
    S(D, ge);
  });
  var be = m(Ue, 2);
  {
    var Le = (D) => {
      var Y = uh(), ge = f(Y);
      q(() => N(ge, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(D, Y);
    };
    J(be, (D) => {
      n(l) && !n(u).length && D(Le);
    });
  }
  var Ye = m(He, 2);
  {
    var Ge = (D) => {
      var Y = fh(), ge = f(Y);
      {
        var Re = (Qe) => {
          var te = dh(), Ke = f(te);
          q(() => N(Ke, n(c) || r())), S(Qe, te);
        };
        J(ge, (Qe) => {
          (n(c) || r()) && Qe(Re);
        });
      }
      var Oe = m(ge, 2), K = f(Oe);
      let le;
      var ve = m(f(K)), Ne = f(ve), X = m(ve, 4);
      let we;
      var Me = f(X), Te = m(K, 2), je = m(Te, 2), De = m(je, 2), rt = m(De, 2), $e = f(rt);
      sn(Oe, (Qe) => ln?.(Qe)), q(
        (Qe, te, Ke) => {
          le = Et(K, "", le, Qe), N(Ne, te), we = Fe(X, 1, "svelte-1bn1j5r", null, we, { some: n(P).discarding }), N(Me, Ke), De.disabled = !n(_).length, rt.disabled = !n(l), N($e, n(F) ? `Add ${n(F)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ht(n(s).length).length ?? ""}ch` }),
          () => ht(n(P).keeping),
          () => ht(n(P).discarding)
        ]
      ), V("click", Te, () => w(b, "cancel")), V("click", je, () => w(b, "keys")), V("click", De, pe), V("click", rt, () => w(b, "add")), S(D, Y);
    };
    J(Ye, (D) => {
      (n(l) || n(c)) && D(Ge);
    });
  }
  var Ve = m(Ye, 2);
  {
    var We = (D) => {
      {
        let Y = /* @__PURE__ */ B(() => he(n(p).shot));
        ac(D, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(Y);
          },
          onclose: () => w(p, null)
        });
      }
    };
    J(Ve, (D) => {
      n(p) && D(We);
    });
  }
  var at = m(Ve, 2);
  {
    var mt = (D) => {
      const Y = /* @__PURE__ */ B(() => n(E).get(n(u)[n(d)].g));
      {
        let ge = /* @__PURE__ */ B(() => n(A).has(n(u)[n(d)].s));
        nh(D, {
          get members() {
            return n(u);
          },
          get index() {
            return n(d);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(ge);
          },
          get group() {
            return n(Y);
          },
          ongo: (Re) => Ae(n(d) + Re),
          onflip: () => ke([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => Ee(n(u)[n(d)].g),
          onclose: () => w(g, !1)
        });
      }
    };
    J(at, (D) => {
      n(g) && n(u)[n(d)] && D(mt);
    });
  }
  var vt = m(at, 2);
  {
    var lt = (D) => {
      {
        let Y = /* @__PURE__ */ B(() => n(F) ? `Add ${n(F)}?` : "Finish without adding any?"), ge = /* @__PURE__ */ B(() => n(F) ? `Add ${n(F)}` : "Finish");
        Ws(D, {
          get title() {
            return n(Y);
          },
          get yes() {
            return n(ge);
          },
          onno: () => w(b, ""),
          onyes: async () => {
            w(b, ""), await fe, t.onadd();
          },
          children: (Re, Oe) => {
            var K = hh(), le = f(K);
            {
              var ve = (je) => {
                var De = Ml(), rt = f(De);
                q(($e) => N(rt, `${$e ?? ""} will be copied into the library.`), [() => Nn(n(P).bytes)]), S(je, De);
              };
              J(le, (je) => {
                n(F) && je(ve);
              });
            }
            var Ne = m(le, 2);
            {
              var X = (je) => {
                var De = Ml(), rt = f(De);
                q(($e) => N(rt, `The ${$e ?? ""} discarded will be remembered as turned down.`), [() => ht(n(P).discarding)]), S(je, De);
              };
              J(Ne, (je) => {
                n(P).discarding && je(X);
              });
            }
            var we = m(Ne, 2), Me = m(f(we)), Te = f(Me);
            q(
              (je) => {
                ae(Me, "title", t.batch.source), N(Te, je);
              },
              [() => Ls(t.batch.source)]
            ), S(Re, K);
          },
          $$slots: { default: !0 }
        });
      }
    }, wt = (D) => {
      Ws(D, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(b, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (Y, ge) => {
          var Re = vh();
          S(Y, Re);
        },
        $$slots: { default: !0 }
      });
    }, At = (D) => {
      Ws(D, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(b, ""),
        onyes: () => w(b, ""),
        children: (Y, ge) => {
          var Re = mh(), Oe = Je(Re);
          it(
            Oe,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              [
                "↑ ↓",
                "in the large view, the last or next set of look-alikes"
              ],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([K, le]) => K,
            (K, le) => {
              var ve = /* @__PURE__ */ B(() => ta(le, 2));
              let Ne = () => n(ve)[0], X = () => n(ve)[1];
              var we = gh(), Me = Je(we);
              it(Me, 20, () => Ne().split(" "), (De) => De, (De, rt) => {
                var $e = ph(), Qe = f($e);
                q(() => N(Qe, rt)), S(De, $e);
              });
              var Te = m(Me, 2), je = f(Te);
              q(() => N(je, X())), S(K, we);
            }
          ), S(Y, Re);
        },
        $$slots: { default: !0 }
      });
    };
    J(vt, (D) => {
      n(b) === "add" ? D(lt) : n(b) === "cancel" ? D(wt, 1) : n(b) === "keys" && D(At, 2);
    });
  }
  q(() => {
    Ie = Et(He, "", Ie, { "padding-top": `${n(T) + 30}px` }), tt = Et(Ue, "", tt, { height: `${n(L).height ?? ""}px` });
  }), zd("y", () => n(k), (D) => w(k, D, !0)), Qi("innerHeight", (D) => w(R, D, !0)), V("pointermove", Ue, qe), Kr(Ue, "clientWidth", (D) => w(x, D)), S(e, Xe), xt();
}
Rt(["click", "pointermove"]);
var wh = /* @__PURE__ */ C('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), yh = /* @__PURE__ */ C('<div class="drive none svelte-n43wxv"> </div>'), xh = /* @__PURE__ */ C('<p class="error svelte-n43wxv" role="alert"> </p>'), kh = /* @__PURE__ */ C(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Sh(e, t) {
  yt(t, !0);
  let r = de(t, "error", 3, ""), a = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(void 0);
  async function u() {
    w(s, (await qn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  Pn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    w(o, !0), w(c, "");
    try {
      const h = (await qn.pick()).path;
      h && (w(a, h, !0), await Hr(), n(
        i
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      w(c, h.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function v(h) {
    w(l, h, !0), w(c, ""), await t.onscan(h), w(l, "");
  }
  Xo(e, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var b = kh(), _ = m(Je(b), 2);
      it(
        _,
        17,
        () => n(s) ?? [],
        (F) => F.path,
        (F, I) => {
          var j = wh(), W = m(f(j), 2), Z = f(W), me = f(Z), ne = m(Z, 2), fe = f(ne), ee = m(W, 2), ke = f(ee);
          q(
            (pe, ce) => {
              j.disabled = !!n(l), ae(j, "title", n(I).path), N(me, n(I).label || "Card"), N(fe, `${pe ?? ""} · ${ce ?? ""} on it`), N(ke, n(l) === n(I).path ? "Starting…" : "Find new photos");
            },
            [
              () => Ls(n(I).path, 40),
              () => Nn(n(I).used)
            ]
          ), V("click", j, () => v(n(I).path)), S(F, j);
        },
        (F) => {
          var I = yh(), j = f(I);
          q(() => N(j, n(s) ? "Put a card in and it will show up here." : "")), S(F, I);
        }
      );
      var p = m(_, 2), x = m(f(p), 2), k = f(x);
      yi(k);
      var R = m(k, 2), T = f(R), E = m(R, 2);
      let A;
      var L = f(E);
      wn(E, (F) => w(i, F), () => n(i));
      var O = m(p, 2);
      {
        var P = (F) => {
          var I = xh(), j = f(I);
          q(() => N(j, n(c) || r())), S(F, I);
        };
        J(O, (F) => {
          (n(c) || r()) && F(P);
        });
      }
      q(
        (F, I) => {
          ae(k, "title", n(a)), R.disabled = n(o), N(T, n(o) ? "Choosing…" : "Choose…"), A = Fe(E, 1, "menu", null, A, F), E.disabled = I, N(L, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), zt("submit", p, (F) => {
        F.preventDefault(), v(n(a));
      }), Ji(k, () => n(a), (F) => w(a, F)), V("click", R, d), S(h, b);
    },
    $$slots: { default: !0 }
  }), xt();
}
Rt(["click"]);
var Eh = /* @__PURE__ */ C('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Mh = /* @__PURE__ */ yn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Th = /* @__PURE__ */ C('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ah = /* @__PURE__ */ C('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Rh = /* @__PURE__ */ C('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Ph = /* @__PURE__ */ C('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Ch = /* @__PURE__ */ C('<button class="menu">Cancel import</button>'), zh = /* @__PURE__ */ C('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Lh = /* @__PURE__ */ C('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Oh = /* @__PURE__ */ C('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Ih(e, t) {
  yt(t, !0);
  const r = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, a = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ B(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ B(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ B(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ B(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (b) => n(i) ? Nn(b) : ht(b), d = /* @__PURE__ */ B(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ B(() => n(d) > 0.05 ? Zd(n(l).left) : ""), h = /* @__PURE__ */ B(() => a.filter(([b]) => b === "new" || t.batch?.counts[b])), g = /* @__PURE__ */ B(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ B(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Xo(e, {
      get title() {
        return n(b);
      },
      children: (_, p) => {
        var x = Oh(), k = Je(x), R = f(k), T = m(k, 2);
        {
          var E = (A) => {
            var L = Lh(), O = Je(L);
            _s(O, () => n(c), (pe) => {
              var ce = Eh();
              let Ee;
              var G = f(ce);
              let he;
              q(
                (Ae) => {
                  Ee = Fe(ce, 1, "track svelte-1p70u5a", null, Ee, { unknown: t.running && !n(d) }), ae(ce, "aria-label", r[n(o)[n(c)]]), ae(ce, "aria-valuenow", Ae), he = Et(G, "", he, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), S(pe, ce);
            });
            var P = m(O, 2), F = f(P), I = f(F), j = m(F, 2), W = f(j), Z = m(P, 2);
            it(Z, 22, () => n(o), (pe) => pe, (pe, ce, Ee) => {
              var G = Th();
              let he;
              var Ae = f(G), se = f(Ae);
              {
                var Se = (Ze) => {
                  var _e = Mh();
                  S(Ze, _e);
                };
                J(se, (Ze) => {
                  n(Ee) < n(c) && Ze(Se);
                });
              }
              var qe = m(Ae);
              q(() => {
                ae(G, "aria-current", n(Ee) === n(c) ? "step" : void 0), he = Fe(G, 1, "svelte-1p70u5a", null, he, {
                  done: n(Ee) < n(c),
                  now: n(Ee) === n(c),
                  still: !t.running
                }), N(qe, ` ${r[ce] ?? ""}`);
              }), S(pe, G);
            });
            var me = m(Z, 2);
            {
              var ne = (pe) => {
                var ce = Rh(), Ee = f(ce), G = f(Ee), he = f(G), Ae = m(G), se = f(Ae), Se = m(Ee, 2);
                it(Se, 17, () => n(h), ([qe, Ze]) => qe, (qe, Ze) => {
                  var _e = /* @__PURE__ */ B(() => ta(n(Ze), 2));
                  let ze = () => n(_e)[0], Q = () => n(_e)[1];
                  var Ce = Ah(), Xe = f(Ce), nt = f(Xe), He = m(Xe), Ie = f(He);
                  q(
                    (Ue) => {
                      Fe(Ce, 1, Yo(ze()), "svelte-1p70u5a"), N(nt, Ue), N(Ie, Q());
                    },
                    [
                      () => t.batch?.files ? ht(t.batch.counts[ze()] ?? 0) : "–"
                    ]
                  ), S(qe, Ce);
                }), q(
                  (qe, Ze) => {
                    N(he, qe), N(se, `found${Ze ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ht(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Nn(t.batch.bytes)}` : ""
                  ]
                ), S(pe, ce);
              };
              J(me, (pe) => {
                n(s) || pe(ne);
              });
            }
            var fe = m(me, 2);
            {
              var ee = (pe) => {
                var ce = Ph(), Ee = m(f(ce), 2);
                V("click", Ee, function(...G) {
                  t.onstop?.apply(this, G);
                }), S(pe, ce);
              }, ke = (pe) => {
                var ce = zh(), Ee = f(ce);
                let G;
                var he = f(Ee), Ae = m(Ee, 2);
                {
                  var se = (qe) => {
                    var Ze = Ch();
                    V("click", Ze, function(..._e) {
                      t.oncancel?.apply(this, _e);
                    }), S(qe, Ze);
                  };
                  J(Ae, (qe) => {
                    n(s) || qe(se);
                  });
                }
                var Se = m(Ae, 2);
                q(
                  (qe) => {
                    G = Fe(Ee, 1, "svelte-1p70u5a", null, G, qe), N(he, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), V("click", Se, function(...qe) {
                  t.oncontinue?.apply(this, qe);
                }), S(pe, ce);
              };
              J(fe, (pe) => {
                t.running ? pe(ee) : pe(ke, -1);
              });
            }
            q(
              (pe) => {
                N(I, `${pe ?? ""} `), N(W, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), S(A, L);
          };
          J(T, (A) => {
            t.running !== "drop" && A(E);
          });
        }
        q(
          (A) => {
            ae(k, "title", t.batch?.source), N(R, `${A ?? ""} `);
          },
          [
            () => t.batch ? Ls(t.batch.source, 72) : ""
          ]
        ), S(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  xt();
}
Rt(["click"]);
var Nh = /* @__PURE__ */ C('<p class="quiet svelte-1aecffl"> </p>'), jh = /* @__PURE__ */ C("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Fh = /* @__PURE__ */ C('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Dh(e, t) {
  yt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(Mt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ B(() => n(r)?.batch ?? null), c = /* @__PURE__ */ B(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function i() {
    try {
      w(r, await qn.status(), !0), w(a, "");
    } catch (_) {
      w(a, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await i();
    } catch (p) {
      await i(), w(a, p.message, !0);
    }
  }
  Tt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = _ ? `${_}…` : p ?? "Add photos";
  }), Pn(() => {
    let _ = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), _ = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(_);
  });
  function d() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = On(), h = Je(v);
  {
    var g = (_) => {
      {
        let p = /* @__PURE__ */ B(() => n(r).error || n(a));
        _h(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(qn.add),
          oncancel: () => u(qn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, b = (_) => {
      var p = Fh(), x = Je(p);
      vc(x, {});
      var k = m(x, 2), R = f(k);
      {
        var T = (P) => {
          var F = Nh(), I = f(F);
          q(() => N(I, n(a) || "Loading…")), S(P, F);
        }, E = (P) => {
          var F = jh();
          S(P, F);
        }, A = (P) => {
          {
            let F = /* @__PURE__ */ B(() => n(a) || n(r).error);
            Sh(P, {
              onscan: (I) => u(() => qn.scan(I)),
              get error() {
                return n(F);
              }
            });
          }
        }, L = (P) => {
          Sf(P, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, O = (P) => {
          {
            let F = /* @__PURE__ */ B(() => n(c) === "start" ? null : n(l)), I = /* @__PURE__ */ B(() => n(a) || n(r).error);
            Ih(P, {
              get batch() {
                return n(F);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(I);
              },
              onstop: () => u(qn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? qn.add() : qn.scan()),
              oncancel: () => u(qn.drop)
            });
          }
        };
        J(R, (P) => {
          n(r) === null ? P(T) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? P(A, 2) : n(c) === "done" && !n(r).running ? P(L, 3) : P(O, -1) : P(E, 1);
        });
      }
      S(_, p);
    };
    J(h, (_) => {
      n(c) === "review" && !n(r).running ? _(g) : _(b, -1);
    });
  }
  S(e, v), xt();
}
const Aa = "G:\\photos", Tl = [
  {
    id: 0,
    name: "no_image_content",
    title: "Excluded so far",
    blurb: "What each exclude rule takes out. Delete a rule to undo it.",
    sheet: !1,
    rule: !1,
    heading: ["rule", ""],
    picker: "By rule",
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Folder names",
    blurb: "Apps and tools fill folders such as caches and downloaded packages. A rule here matches every folder with that name.",
    heading: ["folder name", "folders"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Count only what is still kept",
    picker: "Folders by name",
    prompt: "Pick a folder name",
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (e) => e.key === "unknown" ? "unknown" : e.key.startsWith(">") ? `over ${e.key.slice(1)} px` : `${e.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (e) => e.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (e) => ({
      column: "camera",
      op: "=",
      value: e.key === "exif camera" ? 1 : 0
    })
  },
  {
    id: 6,
    name: "source_folder",
    title: "Source folder",
    blurb: "Your top folders, then the folders inside each one.",
    heading: ["folder", ""],
    drill: !0,
    picker: "Folders",
    prompt: "Pick a folder",
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Aa}\\${t}\\${e.key}` : `${Aa}\\${e.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "Everything your rules still keep, as thumbnails. Look through it before you apply.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Folder tree",
    blurb: "Folders that still hold kept files, biggest first. Excluding one takes its subfolders too.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    picker: "Folder tree",
    prompt: "Pick a folder",
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function pc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Aa.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Vo(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Bh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const Al = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ss(e) {
  const { column: t, op: r, value: a } = e;
  if (t in Al)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Al[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function qh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function gc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && qh(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const os = (e, t = St, r = St, a = St, s = St) => {
  var o = Hh(), l = f(o), c = f(l), i = m(l, 2), u = f(i), d = f(u), v = m(u, 2), h = f(v);
  q(
    (g, b) => {
      Fe(l, 1, Yo(t()), "svelte-1vgp6n7"), N(c, r()), N(d, g), N(h, b);
    },
    [
      () => a() === void 0 ? "…" : ht(a()),
      () => a() === void 0 ? "" : Nn(s())
    ]
  ), S(e, o);
};
var Hh = /* @__PURE__ */ C('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Yh = /* @__PURE__ */ C('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Kh(e, t) {
  yt(t, !0);
  let r = de(t, "counts", 3, null), a = de(t, "files", 3, null), s = de(t, "filesAt", 3, null), o = de(t, "stale", 3, !1), l = de(t, "busy", 3, !1);
  const c = /* @__PURE__ */ B(() => a() === "loading");
  var i = Yh(), u = f(i);
  let d;
  var v = m(f(u), 2), h = f(v);
  os(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = m(h, 2);
  os(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = m(u, 2), _ = m(f(b), 2), p = f(_);
  let x;
  var k = f(p);
  os(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(k, 2);
  os(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = m(p, 2), E = f(T), A = m(_, 2);
  let L;
  var O = f(A);
  {
    var P = (W) => {
      var Z = an("This can take half a minute.");
      S(W, Z);
    }, F = (W) => {
      var Z = an("Rules changed since this count. Recounting can take half a minute.");
      S(W, Z);
    }, I = (W) => {
      var Z = an();
      q(() => N(Z, `Saved rules only, counted at ${s() ?? ""}.`)), S(W, Z);
    }, j = (W) => {
      var Z = an("Not counted yet.");
      S(W, Z);
    };
    J(O, (W) => {
      n(c) ? W(P) : o() ? W(F, 1) : a() ? W(I, 2) : W(j, -1);
    });
  }
  q(() => {
    d = Fe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Fe(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(c) }), T.disabled = n(c), N(E, n(c) ? "Counting…" : "Recount"), L = Fe(A, 1, "svelte-1vgp6n7", null, L, { stale: o() });
  }), V("click", T, function(...W) {
    t.onfiles?.apply(this, W);
  }), S(e, i), xt();
}
Rt(["click"]);
let Rl = "";
var Uh = /* @__PURE__ */ C('<span class="badge"> </span>'), Wh = /* @__PURE__ */ C('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Gh = /* @__PURE__ */ C('<button class="link">Clear</button>'), Xh = /* @__PURE__ */ C('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Vh = /* @__PURE__ */ C('<span class="n"> </span>'), Zh = /* @__PURE__ */ C('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Jh = /* @__PURE__ */ C('<p class="quiet svelte-19tg5h7"> </p>'), Qh = /* @__PURE__ */ C('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), $h = /* @__PURE__ */ C('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function ev(e, t) {
  yt(t, !0);
  let r = de(t, "dimensions", 19, () => []), a = de(t, "filters", 19, () => ({})), s = de(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    camera: 2,
    lens: 2,
    ext: 2,
    root: 2,
    orient: 3,
    res: 3,
    size: 3,
    grade: 3,
    gps: 4,
    pair: 4,
    dup: 4,
    dated: 4
  }, c = (E) => {
    const [A, L] = [
      l[r()[E - 1]?.name],
      l[r()[E].name]
    ];
    return A !== void 0 && L !== void 0 && A !== L;
  };
  let i = /* @__PURE__ */ $(Mt(Rl)), u = /* @__PURE__ */ $("");
  const d = (E) => a()[E] ?? [], v = /* @__PURE__ */ B(() => r().find((E) => E.name === n(i)) ?? r().find((E) => d(E.name).length > 0) ?? r().find((E) => E.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ B(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ B(() => (n(v)?.options ?? []).filter((E) => n(h).every((A) => E.label.toLowerCase().includes(A))));
  function b(E) {
    w(i, Rl = E, !0), w(u, "");
  }
  function _(E) {
    E.key !== "Escape" || !n(u) || (E.preventDefault(), E.stopPropagation(), w(u, ""));
  }
  function p(E) {
    const A = d(n(v).name);
    s()(n(v).name, A.includes(E) ? A.filter((L) => L !== E) : [...A, E]);
  }
  var x = $h(), k = f(x);
  it(k, 23, r, (E) => E.name, (E, A, L, O) => {
    const P = /* @__PURE__ */ B(() => d(n(A).name).length);
    var F = Wh();
    let I;
    var j = f(F), W = f(j), Z = m(j, 2);
    {
      var me = (ne) => {
        var fe = Uh(), ee = f(fe);
        q(() => N(ee, n(P))), S(ne, fe);
      };
      J(Z, (ne) => {
        n(P) && ne(me);
      });
    }
    q(
      (ne) => {
        I = Fe(F, 1, "item kind svelte-19tg5h7", null, I, ne), ae(F, "aria-selected", n(A) === n(v)), ae(F, "data-current", n(A) === n(v)), N(W, n(A).title);
      },
      [
        () => ({
          here: n(A) === n(v),
          starts: c(n(L))
        })
      ]
    ), V("click", F, () => b(n(A).name)), S(E, F);
  });
  var R = m(k, 2);
  {
    var T = (E) => {
      var A = Qh(), L = f(A), O = f(L), P = f(O), F = m(O, 2);
      {
        var I = (ne) => {
          var fe = Gh();
          V("click", fe, () => s()(n(v).name, [])), S(ne, fe);
        }, j = /* @__PURE__ */ B(() => d(n(v).name).length);
        J(F, (ne) => {
          n(j) && ne(I);
        });
      }
      var W = m(L, 2);
      {
        var Z = (ne) => {
          var fe = Xh();
          q(() => ae(fe, "aria-label", `Search ${n(v).title ?? ""}`)), V("keydown", fe, _), Ji(fe, () => n(u), (ee) => w(u, ee)), S(ne, fe);
        };
        J(W, (ne) => {
          n(v).options.length > o && ne(Z);
        });
      }
      var me = m(W, 2);
      it(
        me,
        21,
        () => n(g),
        (ne) => ne.value,
        (ne, fe) => {
          const ee = /* @__PURE__ */ B(() => d(n(v).name).includes(n(fe).value));
          var ke = Zh();
          let pe;
          var ce = m(f(ke), 2), Ee = f(ce), G = m(ce, 2);
          {
            var he = (Ae) => {
              var se = Vh(), Se = f(se);
              q((qe) => N(Se, qe), [() => ht(n(fe).count)]), S(Ae, se);
            };
            J(G, (Ae) => {
              n(fe).count !== null && Ae(he);
            });
          }
          q(() => {
            pe = Fe(ke, 1, "item", null, pe, { on: n(ee) }), ae(ke, "aria-checked", n(ee)), ae(ke, "title", n(fe).label), N(Ee, n(fe).label);
          }), V("click", ke, () => p(n(fe).value)), S(ne, ke);
        },
        (ne) => {
          var fe = Jh(), ee = f(fe);
          q((ke) => N(ee, ke), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), S(ne, fe);
        }
      ), q(() => {
        ae(A, "aria-label", n(v).title), N(P, n(v).title);
      }), S(E, A);
    };
    J(R, (E) => {
      n(v) && E(T);
    });
  }
  S(e, x), xt();
}
Rt(["click", "keydown"]);
var tv = /* @__PURE__ */ C('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ls(e, t) {
  yt(t, !0);
  let r = de(t, "left", 3, 0), a = /* @__PURE__ */ $(null);
  Pn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = tv();
  let o;
  var l = f(s);
  Cs(l, () => t.children), wn(s, (c) => w(a, c), () => n(a)), sn(s, (c) => ln?.(c)), q(() => {
    ae(s, "aria-label", t.label), o = Et(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...c) {
    rc?.apply(this, c);
  }), Yr(1, s, () => xs, () => ({ duration: 180 })), Yr(2, s, () => xs, () => ({ duration: 110 })), S(e, s), xt();
}
Rt(["keydown"]);
const mc = "photos.stack", Zo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Xs = { on: !0, look: Zo[0].value, level: null };
function nv(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Xs };
  }
  return t === null || typeof t != "object" ? { ...Xs } : {
    on: t.on !== !1,
    look: Zo.some((r) => r.value === t.look) ? t.look : Xs.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function rv() {
  return nv(localStorage.getItem(mc));
}
function Pl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(mc, JSON.stringify(a)), a;
}
function av(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Cl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var sv = /* @__PURE__ */ C('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), ov = /* @__PURE__ */ C('<button role="radio" data-item=""> </button>'), lv = /* @__PURE__ */ C('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), iv = /* @__PURE__ */ C('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), cv = /* @__PURE__ */ C('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), uv = /* @__PURE__ */ C('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), dv = /* @__PURE__ */ C('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function fv(e, t) {
  yt(t, !0);
  let r = de(t, "offered", 3, null), a = de(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = de(t, "none", 3, !1), o = de(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ B(() => r()?.levels ?? []), c = /* @__PURE__ */ B(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ $(null);
  function u(R) {
    const T = { ...t.stacking, ...R };
    a().photos > 0 ? w(i, T, !0) : o()(T);
  }
  function d(R) {
    R !== n(c) && u({ level: R === r().default ? null : R });
  }
  var v = dv(), h = f(v), g = m(f(h), 2);
  let b;
  var _ = m(h, 2);
  {
    var p = (R) => {
      var T = cv(), E = Je(T), A = m(f(E), 2);
      it(A, 21, () => Zo, (I) => I.value, (I, j) => {
        var W = sv();
        let Z;
        var me = f(W), ne = m(me);
        q(() => {
          Z = Fe(W, 1, "look svelte-qfl0n1", null, Z, { on: t.stacking.look === n(j).value }), ae(W, "aria-checked", t.stacking.look === n(j).value), Fe(me, 1, `mini ${n(j).value ?? ""}`, "svelte-qfl0n1"), N(ne, ` ${n(j).label ?? ""}`);
        }), V("click", W, () => o()({ ...t.stacking, look: n(j).value })), S(I, W);
      });
      var L = m(E, 2);
      {
        var O = (I) => {
          var j = lv(), W = m(f(j), 2);
          it(W, 21, () => n(l), (Z) => Z.value, (Z, me) => {
            var ne = ov();
            let fe;
            var ee = f(ne);
            q(() => {
              fe = Fe(ne, 1, "segment", null, fe, { on: n(me).value === n(c) }), ae(ne, "aria-checked", n(me).value === n(c)), N(ee, n(me).label);
            }), V("click", ne, () => d(n(me).value)), S(Z, ne);
          }), S(I, j);
        };
        J(L, (I) => {
          n(l).length && I(O);
        });
      }
      var P = m(L, 2);
      {
        var F = (I) => {
          var j = iv();
          S(I, j);
        };
        J(P, (I) => {
          s() && I(F);
        });
      }
      S(R, T);
    };
    J(_, (R) => {
      t.stacking.on && R(p);
    });
  }
  var x = m(_, 2);
  {
    var k = (R) => {
      var T = uv(), E = f(T), A = f(E), L = m(E, 2), O = f(L), P = m(O, 2);
      q(
        (F) => N(A, `This clears your selection of ${F ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ht(a().photos)]
      ), V("click", O, () => w(i, null)), V("click", P, () => {
        const F = n(i);
        w(i, null), o()(F);
      }), S(R, T);
    };
    J(x, (R) => {
      n(i) && R(k);
    });
  }
  q(() => {
    ae(h, "aria-checked", t.stacking.on), b = Fe(g, 1, "switch", null, b, { on: t.stacking.on });
  }), V("click", h, () => u({ on: !t.stacking.on })), S(e, v), xt();
}
Rt(["click"]);
const qt = 4, rr = 220, bc = 340 / rr, Es = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, hv = 3;
function Os(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Es[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function la(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function vv(e, t, r, a, s, o, l = rr) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, v = 1 / 0;
    for (; i < e.length && (u += la(e[i]), d += la(e[i]) * Os(o, e[i]), i++, v = (r - qt * (i - c - 1) + d) / u, !(v <= l)); )
      ;
    if (v > l && !a) break;
    s(c, i, Math.round(v > l * bc ? l : v)), c = i;
  }
  return c;
}
const Jo = 28, Mo = 34, pv = 24, gv = 160 / rr, _c = 300 / rr, mv = (e, t) => Math.min(t * gv, e * 0.3), bv = 4, zl = 64, Is = 8;
function tr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Is && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Ll = 2 ** 20;
function _v(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(la(e[i]) * Ll) / Ll;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Os(a, e[i]), c.push(tr(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const v = qt * (u - i - 1) + (Jo - qt) * (d - 1);
      return (r - v + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function wv(e, t) {
  return e > t * _c ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Ol(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + wv(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function yv(e, t, r, a, s, o, l, c = rr) {
  const i = a ? e.length : e.length - Is, u = (_, p, x) => {
    const k = x > c * _c;
    s(_, p, Math.round(k ? c : x), k);
  }, d = mv(r, c), { day: v, wide: h, fill: g } = _v(e, t, r, o, l);
  let b = t;
  for (; b < i; ) {
    const _ = [];
    let p = b, x = !0;
    for (; p < i && p - b < zl; ) {
      const E = v(p), A = p > 0 && (p > t ? v(p - 1) : tr(e, p - 1, l)) === E;
      let L = p + 1;
      for (; L < i && v(L) === E; ) L++;
      if (A || g(p, L, 1) < d) break;
      if (L === i && !a) {
        x = !1;
        break;
      }
      _.push({ from: p, to: L }), p = L;
    }
    if (_.length) {
      if (!x || p === i && !a) return b;
      const E = Ol(_.length, d, c, (A, L) => g(_[A].from, _[L - 1].to, L - A));
      p - b >= zl && p < i && E.length > 2 && (E.length -= 2);
      for (const A of E) u(_[A.from].from, _[A.to - 1].to, A.height);
      b = _[E[E.length - 1].to - 1].to;
      continue;
    }
    if (!x) return b;
    const k = v(b);
    let R = b + 1;
    for (; R < i && v(R) === k; ) R++;
    for (; h(b, R) * c > r * bv; ) {
      let E = b + 1;
      for (; E < R && g(b, E, 1) > c; ) E++;
      u(b, E, g(b, E, 1)), b = E;
    }
    if (R === i && !a) return b;
    const T = b;
    for (const E of Ol(R - T, d, c, (A, L) => g(T + A, T + L, 1)))
      u(T + E.from, T + E.to, E.height);
    b = R;
  }
  return b;
}
const Ms = 28, wc = 14;
function xv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Is;
  let u = t;
  for (; u < i; ) {
    let d = u, v = 0, h = r + qt, g = 1 / 0;
    for (; d < i; ) {
      const _ = la(e[d]);
      if (v += _, h += _ * Os(o, e[d]) - qt, (d === 0 || tr(e, d, l) !== tr(e, d - 1, l)) && (h -= Ms + qt + (d > u ? wc : 0)), d++, g = h / v, g <= c) break;
    }
    if (g > c && !a) break;
    const b = g > c * bc;
    s(u, d, Math.round(b ? c : g), b), u = d;
  }
  return u;
}
function To(e, t, r, a, s, o, l = null, c = !1, i = rr) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + qt : 0;
  const v = (h, g, b, _ = !1) => {
    const p = [];
    for (let k = h; l && k < g; k++) {
      const R = tr(t, k, l), T = k > 0 ? tr(t, k - 1, l) : void 0;
      R !== T && p.push({ at: k, day: R, month: T === void 0 || R?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const x = p.length && !c ? Mo + (h > 0 ? pv : 0) : 0;
    e.push({ top: d + x, height: b, from: h, to: g, lead: x, loose: _, days: p, beside: c }), d += x + b + qt;
  };
  return l ? (c ? xv : yv)(t, r, a, s, v, o, l, i) : vv(t, r, a, s, v, o, i);
}
function Ar(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Ms + qt + (l > e.from ? wc : 0) : l > e.from && (o += Jo - qt));
    const c = Os(a, t[l]), i = Math.round(la(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + qt;
  }
  return s;
}
function Il(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Ar(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - qt - Ms;
    return { ...o, beside: !0, leads: l === 0, x: c, w: Ms, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - Jo / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - Mo, height: Mo };
  });
}
function kv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Ao(e, t) {
  return Es[e] ? kv(t, Es[e].steps.length) : [];
}
function yc(e, t, r, a) {
  const { steps: s, lean: o } = Es[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, v = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: v(c), open: v(c + hv * (u + 1) / t) };
  });
}
function Vs(e, t, r, a, s) {
  const o = An(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of Ar(i, t, r, s))
        i.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function An(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < t ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const Dr = [95, 125, 165, rr, 290, 380], Ga = Dr[0], Qo = Dr[Dr.length - 1], xc = "photos.zoom";
function kc(e, t) {
  return (t > 0 ? Dr.find((r) => r > e) : Dr.filter((r) => r < e).at(-1)) ?? null;
}
function Ro(e) {
  return 100 * Math.log(e / Ga) / Math.log(Qo / Ga);
}
function Po(e) {
  return Math.round(Ga * (Qo / Ga) ** (e / 100));
}
function Sv() {
  const e = Number(localStorage.getItem(xc));
  return e >= Ga && e <= Qo ? e : rr;
}
function Ev(e) {
  return localStorage.setItem(xc, String(e)), e;
}
var Mv = /* @__PURE__ */ C('<button class="svelte-l88x4i"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-l88x4i"><rect></rect></svg></button>'), Tv = /* @__PURE__ */ C('<div class="zoom svelte-l88x4i" role="group" aria-label="Photo size"><!> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-l88x4i"/> <!></div>');
function Av(e, t) {
  yt(t, !0);
  const r = (_, p = St, x = St, k = St, R = St, T = St, E = St, A = St, L = St) => {
    const O = /* @__PURE__ */ B(() => kc(t.size, p()));
    var P = Mv(), F = f(P), I = f(F);
    q(() => {
      ae(P, "title", k()), ae(P, "aria-label", x()), ae(P, "aria-disabled", n(O) === null), ae(I, "x", R()), ae(I, "y", T()), ae(I, "width", E()), ae(I, "height", A()), ae(I, "rx", L());
    }), V("pointerdown", P, c), V("pointermove", P, i), V("click", P, () => u(n(O))), S(_, P);
  }, a = /* @__PURE__ */ B(() => Ro(t.size));
  let s = /* @__PURE__ */ $(null), o = 0, l = !1;
  function c(_) {
    o = _.clientX, l = !1, _.currentTarget.setPointerCapture(_.pointerId);
  }
  function i(_) {
    if (!_.buttons || !n(s).offsetWidth || !l && Math.abs(_.clientX - o) < 4) return;
    l = !0;
    const { left: p, width: x, height: k } = n(s).getBoundingClientRect(), R = (_.clientX - p - k / 2) / (x - k);
    t.onzoom(Po(100 * Math.min(1, Math.max(0, R))));
  }
  function u(_) {
    !l && _ !== null && t.onzoom(_), l = !1;
  }
  var d = Tv();
  let v;
  var h = f(d);
  r(h, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var g = m(h, 2);
  wn(g, (_) => w(s, _), () => n(s));
  var b = m(g, 2);
  r(b, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(() => {
    v = Et(d, "", v, { "--at": n(a) / 100 }), ae(g, "aria-valuetext", `${t.size ?? ""} pixels tall`), Ir(g, n(a));
  }), V("input", g, (_) => t.onzoom(Po(_.currentTarget.valueAsNumber))), S(e, d), xt();
}
Rt(["pointerdown", "pointermove", "click", "input"]);
const Nl = (e, t = St, r = St, a = St, s = St, o = St) => {
  var l = Rv(), c = f(l);
  q(() => {
    ae(c, "x", t()), ae(c, "y", r()), ae(c, "width", a()), ae(c, "height", s()), ae(c, "rx", o());
  }), S(e, l);
};
var Rv = /* @__PURE__ */ yn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1udx2vo"><rect class="svelte-1udx2vo"></rect></svg>'), Pv = /* @__PURE__ */ C('<button class="mark svelte-1udx2vo"><!></button>'), Cv = /* @__PURE__ */ yn('<rect class="ghost svelte-1udx2vo" x="1.25" y="3.25" width="13.5" height="9.5" rx="2"></rect><rect class="now svelte-1udx2vo"></rect>', 1), zv = /* @__PURE__ */ C('<span class="rest svelte-1udx2vo"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1udx2vo"></svg></span>'), Lv = /* @__PURE__ */ C('<i class="svelte-1udx2vo"></i>'), Ov = /* @__PURE__ */ C('<!> <i class="here svelte-1udx2vo"></i>', 1), Iv = /* @__PURE__ */ C('<i class="line svelte-1udx2vo"></i><i class="line done svelte-1udx2vo"></i><i class="knob svelte-1udx2vo"></i>', 1), Nv = /* @__PURE__ */ C('<div role="group" aria-label="Photo size"><!> <div class="inside svelte-1udx2vo"><!> <div class="track svelte-1udx2vo"><!> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1udx2vo"/></div> <!></div></div>');
function jv(e, t) {
  yt(t, !0);
  const r = (O, P = St, F = St, I = St) => {
    const j = /* @__PURE__ */ B(() => kc(t.size, P()));
    var W = Pv(), Z = f(W);
    {
      var me = (fe) => {
        Nl(fe, () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
      }, ne = (fe) => {
        Nl(fe, () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75);
      };
      J(Z, (fe) => {
        P() < 0 ? fe(me) : fe(ne, -1);
      });
    }
    q(() => {
      ae(W, "title", I()), ae(W, "aria-label", F()), ae(W, "aria-disabled", n(j) === null);
    }), V("click", W, () => n(j) !== null && t.onzoom(n(j))), S(O, W);
  }, a = /* @__PURE__ */ B(() => Ro(t.size)), s = Dr.length - 1;
  let o = 0, l = !1;
  function c(O) {
    o = O.clientX, l = !1;
  }
  function i(O) {
    O.buttons && Math.abs(O.clientX - o) > 3 && (l = !0);
  }
  function u() {
    t.look === "frames" && !l && t.onzoom(Dr[Math.round(Ro(t.size) / 100 * s)]);
  }
  var d = Nv();
  let v;
  var h = f(d);
  {
    var g = (O) => {
      var P = zv(), F = f(P);
      it(F, 21, () => [n(a) / 100], (I) => 0, (I, j) => {
        const W = /* @__PURE__ */ B(() => 5 + 8.5 * n(j)), Z = /* @__PURE__ */ B(() => 3.6 + 5.9 * n(j));
        var me = Cv(), ne = m(Je(me));
        q(() => {
          ae(ne, "x", 8 - n(W) / 2), ae(ne, "y", 8 - n(Z) / 2), ae(ne, "width", n(W)), ae(ne, "height", n(Z)), ae(ne, "rx", 0.8 + n(j));
        }), S(I, me);
      }), S(O, P);
    };
    J(h, (O) => {
      t.look === "tucked" && O(g);
    });
  }
  var b = m(h, 2), _ = f(b);
  {
    var p = (O) => {
      r(O, () => -1, () => "Zoom out", () => "Smaller photos, more on screen");
    };
    J(_, (O) => {
      t.look !== "frames" && O(p);
    });
  }
  var x = m(_, 2), k = f(x);
  {
    var R = (O) => {
      var P = Ov(), F = Je(P);
      it(F, 17, () => Dr, Yn, (W, Z, me) => {
        const ne = /* @__PURE__ */ B(() => Math.max(0, 1 - Math.abs(n(a) / 100 * s - me))), fe = /* @__PURE__ */ B(() => 5 + me * 2);
        var ee = Lv();
        let ke;
        q(() => ke = Et(ee, "", ke, {
          left: `${me / s * 100}%`,
          width: `${n(fe) ?? ""}px`,
          height: `${3.5 + me * 1.5}px`,
          "--lit": n(ne)
        })), S(W, ee);
      });
      var I = m(F, 2);
      let j;
      q(() => j = Et(I, "", j, {
        left: `${n(a) ?? ""}%`,
        width: `${5 + n(a) / 100 * 10}px`,
        height: `${3.5 + n(a) / 100 * 7.5}px`
      })), S(O, P);
    }, T = (O) => {
      var P = Iv();
      S(O, P);
    };
    J(k, (O) => {
      t.look === "frames" ? O(R) : O(T, -1);
    });
  }
  var E = m(k, 2), A = m(x, 2);
  {
    var L = (O) => {
      r(O, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen");
    };
    J(A, (O) => {
      t.look !== "frames" && O(L);
    });
  }
  q(() => {
    Fe(d, 1, `zoom ${t.look ?? ""}`, "svelte-1udx2vo"), v = Et(d, "", v, { "--at": n(a) / 100 }), ae(E, "aria-valuetext", `${t.size ?? ""} pixels tall`), Ir(E, n(a));
  }), V("pointerdown", E, c), V("pointermove", E, i), V("click", E, u), V("input", E, (O) => t.onzoom(Po(O.currentTarget.valueAsNumber))), S(e, d), xt();
}
Rt(["click", "pointerdown", "pointermove", "input"]);
const Sc = [
  { value: "filled", label: "Filled pill" },
  { value: "bead", label: "Line and bead" },
  { value: "marker", label: "Fine marker" },
  { value: "frames", label: "Growing frames" },
  { value: "tucked", label: "Tucked away" }
], Ec = "photos.sliderlook", Fv = new URLSearchParams(location.search).get("look"), jl = Fv ?? localStorage.getItem(Ec), ya = Mt({
  look: Sc.some((e) => e.value === jl) ? jl : "filled"
});
function Dv(e) {
  ya.look = e, localStorage.setItem(Ec, e);
}
function Fl(e, t) {
  yt(t, !0);
  var r = On(), a = Je(r);
  {
    var s = (l) => {
      Av(l, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return t.onzoom;
        }
      });
    }, o = (l) => {
      var c = On(), i = Je(c);
      _s(i, () => ya.look, (u) => {
        jv(u, {
          get look() {
            return ya.look;
          },
          get size() {
            return t.size;
          },
          get onzoom() {
            return t.onzoom;
          }
        });
      }), S(l, c);
    };
    J(a, (l) => {
      ya.look === "filled" ? l(s) : l(o, -1);
    });
  }
  S(e, r), xt();
}
var Bv = /* @__PURE__ */ C('<span class="badge"> </span>'), qv = /* @__PURE__ */ C("Filters<!>", 1), Hv = /* @__PURE__ */ C('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Yv = /* @__PURE__ */ C('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Kv = /* @__PURE__ */ C('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Uv = /* @__PURE__ */ C('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Wv = /* @__PURE__ */ C('<button class="link svelte-zne36e">Clear all</button>'), Gv = /* @__PURE__ */ C("<div><!> <!></div>"), Xv = /* @__PURE__ */ C('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Vv = /* @__PURE__ */ C('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Zv = /* @__PURE__ */ C('<button role="radio" data-item=""> </button>'), Jv = /* @__PURE__ */ C('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Qv = /* @__PURE__ */ C('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), $v = /* @__PURE__ */ C('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), ep = /* @__PURE__ */ C('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), tp = /* @__PURE__ */ C('<button class="menu go">Stack these</button>'), np = /* @__PURE__ */ C('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), rp = /* @__PURE__ */ C('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ap = /* @__PURE__ */ C('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), sp = /* @__PURE__ */ C('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function op(e, t) {
  yt(t, !0);
  const r = (X, we = St, Me) => {
    let Te = /* @__PURE__ */ Rs(() => Yc(Me?.(), !1));
    var je = Hv();
    let De;
    var rt = f(je);
    {
      var $e = (Ke) => {
        var ot = an();
        q(() => N(ot, n(Ee))), S(Ke, ot);
      }, Qe = (Ke) => {
        var ot = qv(), pt = m(Je(ot));
        {
          var Pt = (It) => {
            var Dt = Bv(), Xt = f(Dt);
            q(() => N(Xt, n(G))), S(It, Dt);
          };
          J(pt, (It) => {
            n(G) && It(Pt);
          });
        }
        S(Ke, ot);
      }, te = (Ke) => {
        var ot = an();
        q(() => N(ot, c().on ? "Stacks" : "Stacks off")), S(Ke, ot);
      };
      J(rt, (Ke) => {
        we() === "sort" ? Ke($e) : we() === "filters" ? Ke(Qe, 1) : Ke(te, -1);
      });
    }
    q(() => {
      De = Fe(je, 1, "menu svelte-zne36e", null, De, { open: n(W) === we(), on: n(Te) }), ae(je, "aria-expanded", n(W) === we());
    }), V("click", je, (Ke) => ze(we(), Ke)), S(X, je);
  };
  let a = de(t, "facets", 3, null), s = de(t, "filters", 19, () => ({})), o = de(t, "sort", 3, "newest"), l = de(t, "dates", 3, null), c = de(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = de(t, "total", 3, null), u = de(t, "tiles", 3, null), d = de(t, "stacked", 3, null), v = de(t, "loading", 3, !1), h = de(t, "day", 3, null), g = de(t, "selecting", 3, !1), b = de(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = de(t, "onfilter", 3, () => {
  }), p = de(t, "onsort", 3, () => {
  }), x = de(t, "ondates", 3, () => {
  }), k = de(t, "onstack", 3, () => {
  }), R = de(t, "onzoom", 3, () => {
  }), T = de(t, "onclear", 3, () => {
  }), E = de(t, "onday", 3, () => {
  }), A = de(t, "onleaveday", 3, () => {
  }), L = de(t, "onselecting", 3, () => {
  }), O = de(t, "oncopy", 3, () => {
  }), P = de(t, "ondeselect", 3, () => {
  }), F = de(t, "onstackthese", 3, null), I = de(t, "fixing", 3, !1), j = de(t, "ontriage", 3, () => {
  }), W = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), Z = /* @__PURE__ */ $(null), me = /* @__PURE__ */ $(0), ne = /* @__PURE__ */ $(null);
  const fe = /* @__PURE__ */ B(() => u() ?? i()), ee = /* @__PURE__ */ B(() => c().on ? d() ?? 0 : 0), ke = ({ options: X }) => X.length > 1 || X.length === 1 && X[0].count < a().total, pe = /* @__PURE__ */ B(() => (a()?.dimensions ?? []).filter((X) => ke(X) || s()[X.name]?.length)), ce = /* @__PURE__ */ B(() => a()?.sorts ?? []), Ee = /* @__PURE__ */ B(() => n(ce).find((X) => X.value === o())?.label ?? o()), G = /* @__PURE__ */ B(() => Object.values(s()).reduce((X, we) => X + we.length, 0)), he = /* @__PURE__ */ B(() => n(pe).flatMap((X) => (s()[X.name] ?? []).map((we) => ({
    dimension: X.name,
    value: we,
    title: X.title,
    label: X.options.find((Me) => Me.value === we)?.label ?? String(we)
  }))));
  function Ae(X) {
    _()(X.dimension, s()[X.dimension].filter((we) => we !== X.value));
  }
  let se = /* @__PURE__ */ $(!1);
  const Se = /* @__PURE__ */ B(() => n(W) === "filters" ? n(se) : n(he).length > 0), qe = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ze = /* @__PURE__ */ B(() => Math.min(qe[n(W)] ?? 0, n(me))), _e = /* @__PURE__ */ B(() => Math.max(0, Math.min((n(ne)?.offsetLeft ?? 0) - 13, n(me) - n(Ze))));
  function ze(X, we) {
    w(ne, we.currentTarget, !0), w(se, n(he).length > 0), w(W, n(W) === X ? "" : X, !0);
  }
  function Q() {
    w(W, ""), n(ne)?.focus({ preventScroll: !0 });
  }
  function Ce(X) {
    X.key === "Escape" && n(W) && Q();
  }
  function Xe(X) {
    n(W) && !X.target.closest(".popover, [aria-haspopup]") && w(W, "");
  }
  function nt(X) {
    n(W) && !X.target.closest(".popover, [aria-haspopup]") && w(W, "");
  }
  Tt(() => {
    h()?.day, w(W, "");
  }), Pn(() => {
    const X = new ResizeObserver(([we]) => {
      const Me = Math.round(we.borderBoxSize?.[0]?.blockSize ?? we.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Me + "px");
    });
    return X.observe(n(Z)), () => {
      X.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var He = sp();
  zt("keydown", fn, Ce), zt("pointerdown", fn, Xe), zt("focusin", fn, nt);
  var Ie = Je(He), Ue = f(Ie), tt = f(Ue);
  let be;
  var Le = f(tt), Ye = f(Le), Ge = f(Ye), Ve = m(Ye, 2), We = f(Ve), at = m(Ve, 2);
  {
    var mt = (X) => {
      var we = Yv(), Me = m(Je(we), 2), Te = f(Me), je = m(Me, 2), De = f(je);
      q(
        (rt) => {
          N(Te, rt), N(De, n(ee) === 1 ? "stack" : "stacks");
        },
        [() => ht(n(ee))]
      ), S(X, we);
    };
    J(at, (X) => {
      n(ee) && X(mt);
    });
  }
  sn(tt, (X) => ln?.(X));
  var vt = m(Ue, 2), lt = f(vt);
  let wt;
  var At = f(lt);
  {
    var D = (X) => {
      var we = Kv(), Me = Je(we), Te = f(Me), je = m(Me, 2), De = f(je), rt = m(De, 2), $e = f(rt), Qe = m(rt, 2), te = m(je, 2), Ke = f(te);
      r(Ke, () => "stacks", () => !c().on);
      var ot = m(Ke, 2);
      Fl(ot, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var pt = m(ot, 2);
      Eo(pt, {}), q(
        (Pt, It, Dt) => {
          ae(De, "title", Pt), De.disabled = !h().previous, N($e, It), ae(Qe, "title", Dt), Qe.disabled = !h().next;
        },
        [
          () => h().previous ? Fr(h().previous) : "No earlier photos",
          () => Fr(h().day),
          () => h().next ? Fr(h().next) : "No later photos"
        ]
      ), V("click", Te, () => A()()), V("click", De, () => E()(h().previous)), V("click", Qe, () => E()(h().next)), S(X, we);
    }, Y = (X) => {
      var we = Xv(), Me = Je(we), Te = f(Me);
      r(Te, () => "sort");
      var je = m(Te, 2);
      r(je, () => "filters", () => n(G) > 0);
      var De = m(je, 2);
      r(De, () => "stacks", () => !c().on);
      var rt = m(De, 2);
      let $e;
      var Qe = m(rt, 2);
      {
        var te = (Dt) => {
          var Xt = Gv();
          let Vt;
          var Ht = f(Xt);
          it(Ht, 17, () => n(he), (oe) => oe.dimension + " " + oe.value, (oe, Pe) => {
            var Be = Uv(), dt = f(Be), Nt = f(dt);
            q(() => {
              ae(Be, "title", `${n(Pe).title ?? ""}: ${n(Pe).label ?? ""}`), ae(Be, "aria-label", `Remove ${n(Pe).title ?? ""}: ${n(Pe).label ?? ""}`), N(Nt, n(Pe).label);
            }), V("click", Be, () => Ae(n(Pe))), S(oe, Be);
          });
          var Lt = m(Ht, 2);
          {
            var nn = (oe) => {
              var Pe = Wv();
              V("click", Pe, () => T()()), S(oe, Pe);
            };
            J(Lt, (oe) => {
              n(he).length > 1 && oe(nn);
            });
          }
          q(() => Vt = Fe(Xt, 1, "chips svelte-zne36e", null, Vt, { waiting: !n(Se) })), S(Dt, Xt);
        };
        J(Qe, (Dt) => {
          (n(he).length || n(Se)) && Dt(te);
        });
      }
      var Ke = m(Me, 2), ot = f(Ke);
      Fl(ot, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var pt = m(ot, 2);
      Eo(pt, {});
      var Pt = m(pt, 2);
      let It;
      q(() => {
        $e = Fe(rt, 1, "menu svelte-zne36e", null, $e, { on: g() }), ae(rt, "aria-checked", g()), It = Fe(Pt, 1, "menu round svelte-zne36e", null, It, { open: n(W) === "more" }), ae(Pt, "aria-expanded", n(W) === "more");
      }), V("click", rt, () => L()(!g())), V("click", Pt, (Dt) => ze("more", Dt)), S(X, we);
    };
    J(At, (X) => {
      h() ? X(D) : X(Y, -1);
    });
  }
  sn(lt, (X) => ln?.(X));
  var ge = m(lt, 2);
  {
    var Re = (X) => {
      ls(X, {
        label: "Sort",
        get left() {
          return n(_e);
        },
        get width() {
          return n(Ze);
        },
        children: (we, Me) => {
          var Te = Qv(), je = Je(Te);
          it(je, 23, () => n(ce), ($e) => $e.value, ($e, Qe, te) => {
            var Ke = Vv();
            let ot;
            var pt = f(Ke), Pt = f(pt);
            q(() => {
              ot = Fe(Ke, 1, "item svelte-zne36e", null, ot, {
                pair: n(te) > 0 && n(te) % 2 === 0,
                on: n(Qe).value === o()
              }), ae(Ke, "aria-checked", n(Qe).value === o()), ae(Ke, "data-current", n(Qe).value === o()), N(Pt, n(Qe).label);
            }), V("click", Ke, () => {
              p()(n(Qe).value), Q();
            }), S($e, Ke);
          });
          var De = m(je, 2);
          {
            var rt = ($e) => {
              var Qe = Jv(), te = m(f(Qe), 2);
              it(te, 21, () => ec, (Ke) => Ke.value, (Ke, ot) => {
                var pt = Zv();
                let Pt;
                var It = f(pt);
                q(() => {
                  Pt = Fe(pt, 1, "segment", null, Pt, { on: n(ot).value === l() }), ae(pt, "aria-checked", n(ot).value === l()), N(It, n(ot).label);
                }), V("click", pt, () => x()(n(ot).value)), S(Ke, pt);
              }), S($e, Qe);
            };
            J(De, ($e) => {
              l() !== null && $e(rt);
            });
          }
          S(we, Te);
        },
        $$slots: { default: !0 }
      });
    }, Oe = (X) => {
      ls(X, {
        label: "Filters",
        get left() {
          return n(_e);
        },
        get width() {
          return n(Ze);
        },
        children: (we, Me) => {
          ev(we, {
            get dimensions() {
              return n(pe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return _();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, K = (X) => {
      ls(X, {
        label: "Stacks",
        get left() {
          return n(_e);
        },
        get width() {
          return n(Ze);
        },
        children: (we, Me) => {
          {
            let Te = /* @__PURE__ */ B(() => a()?.stacking), je = /* @__PURE__ */ B(() => !v() && i() !== null && i() === u());
            fv(we, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Te);
              },
              get selected() {
                return b();
              },
              get none() {
                return n(je);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, le = (X) => {
      ls(X, {
        label: "More",
        get left() {
          return n(_e);
        },
        get width() {
          return n(Ze);
        },
        children: (we, Me) => {
          var Te = $v(), je = f(Te), De = m(je, 2);
          V("click", je, () => location.assign("/add")), V("click", De, () => j()()), S(we, Te);
        },
        $$slots: { default: !0 }
      });
    };
    J(ge, (X) => {
      n(W) === "sort" ? X(Re) : n(W) === "filters" ? X(Oe, 1) : n(W) === "stacks" ? X(K, 2) : n(W) === "more" && X(le, 3);
    });
  }
  wn(Ie, (X) => w(Z, X), () => n(Z));
  var ve = m(Ie, 2);
  {
    var Ne = (X) => {
      var we = ap(), Me = f(we);
      {
        var Te = (De) => {
          var rt = np(), $e = Je(rt), Qe = f($e), te = f(Qe), Ke = m(Qe, 2), ot = f(Ke), pt = m(Ke, 2);
          {
            var Pt = (Ht) => {
              var Lt = ep(), nn = m(Je(Lt), 2), oe = f(nn), Pe = m(nn, 2), Be = f(Pe);
              q(
                (dt) => {
                  N(oe, dt), N(Be, b().stacks === 1 ? "stack" : "stacks");
                },
                [() => ht(b().stacks)]
              ), S(Ht, Lt);
            };
            J(pt, (Ht) => {
              b().stacks && Ht(Pt);
            });
          }
          var It = m($e, 2);
          {
            var Dt = (Ht) => {
              var Lt = tp();
              q(() => Lt.disabled = I()), V("click", Lt, () => F()()), S(Ht, Lt);
            };
            J(It, (Ht) => {
              F() && Ht(Dt);
            });
          }
          var Xt = m(It, 2), Vt = m(Xt, 2);
          q(
            (Ht) => {
              N(te, Ht), N(ot, b().photos === 1 ? "photo" : "photos");
            },
            [() => ht(b().photos)]
          ), V("click", Xt, () => O()()), V("click", Vt, () => P()()), S(De, rt);
        }, je = (De) => {
          var rt = rp(), $e = m(Je(rt), 2);
          V("click", $e, () => L()(!1)), S(De, rt);
        };
        J(Me, (De) => {
          b().photos ? De(Te) : De(je, -1);
        });
      }
      sn(we, (De) => ln?.(De)), Yr(1, we, () => ks, () => ({ duration: 180 })), Yr(2, we, () => ks, () => ({ duration: 120 })), S(X, we);
    };
    J(ve, (X) => {
      g() && !h() && X(Ne);
    });
  }
  q(
    (X) => {
      be = Fe(tt, 1, "glass lifts tally svelte-zne36e", null, be, { paired: c().on, loading: v() }), ae(tt, "aria-busy", v()), N(Ge, X), N(We, n(fe) === 1 ? "photo" : "photos"), wt = Fe(lt, 1, "glass lifts bar svelte-zne36e", null, wt, { chipped: n(Se) });
    },
    [() => n(fe) === null ? "…" : ht(n(fe))]
  ), Kr(vt, "clientWidth", (X) => w(me, X)), S(e, He), xt();
}
Rt(["click"]);
const lp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Dl = "That photo is no longer in the library.", Bl = "The file for that photo is not where it should be.", ip = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Dl,
  "/api/reveal 404": Dl,
  "/api/reveal 403": Bl,
  "/api/reveal 409": Bl
};
function cp(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = lp.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: ip[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function up(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function dp(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = up } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = fp(e), h = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, b = t.left + t.width * u, _ = t.top + t.height * d, p = r.left + r.width * u, x = r.top + r.height * d, k = (b - p) * h, R = (_ - x) * g, T = t.width / r.width, E = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + R * R)) : o,
    easing: l,
    css: (A, L) => {
      var O = L * k, P = L * R, F = A + L * T, I = A + L * E;
      return `transform: ${i} translate(${O}px, ${P}px) scale(${F}, ${I});`;
    }
  };
}
function fp(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var t = e, r = 1; t !== null; )
    r *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return r;
}
function hp(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function vp(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function pp(e) {
  return { action: "remove", photos: [e.s] };
}
function gp(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function mp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const bp = 25;
function ql(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = la(o) * r;
    s + qt + l > t && (a.push([]), s = -qt), a.at(-1).push(l), s += qt + l;
  }
  return a;
}
function Hl(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(la)));
  const o = (d) => {
    const v = ql(e, t, d).length;
    return v * d + qt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < bp && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = ql(e, t, a), c = (d) => d.reduce((v, h) => v + h, 0) + qt * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - qt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = i;
    return d.map((g) => {
      const b = {
        x: Math.round(h),
        y: Math.round(u + v * (a + qt)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return h += g + qt, b;
    });
  });
}
function Yl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function _p(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Zs = (e) => {
  var t = wp();
  S(e, t);
};
var wp = /* @__PURE__ */ yn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), yp = /* @__PURE__ */ C('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), xp = /* @__PURE__ */ C('<button class="picture svelte-5g1i2z" type="button"><!></button>'), kp = /* @__PURE__ */ C('<div class="picture svelte-5g1i2z"><!></div>'), Sp = /* @__PURE__ */ C('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Ep = /* @__PURE__ */ C('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Mp = /* @__PURE__ */ C('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Tp = /* @__PURE__ */ C("<div><!> <!></div>"), Ap = /* @__PURE__ */ C('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Rp = /* @__PURE__ */ C('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Pp = /* @__PURE__ */ C('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Cp = /* @__PURE__ */ C('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), zp = /* @__PURE__ */ C('<button class="reset svelte-5g1i2z" type="button"> </button>'), Lp = /* @__PURE__ */ C('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Op(e, t) {
  yt(t, !0);
  const r = (oe, Pe = St) => {
    var Be = yp(), dt = Je(Be), Nt = m(dt, 2);
    let un;
    q(
      (_t) => {
        ae(dt, "src", `/t/${Pe().s ?? ""}.webp`), ae(Nt, "src", `/d/${Pe().s ?? ""}.webp`), ae(Nt, "decoding", n(ee) >= 0 ? "sync" : "async"), un = Fe(Nt, 1, "svelte-5g1i2z", null, un, _t);
      },
      [() => ({ loaded: n(W).has(Pe().id) })]
    ), zt("load", Nt, () => w(W, new Set(n(W)).add(Pe().id), !0)), S(oe, Be);
  };
  let a = de(t, "frames", 19, () => []), s = de(t, "cover", 3, null), o = de(t, "origin", 3, null), l = de(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = de(t, "caption", 3, async () => null), i = de(t, "onsameday", 3, null), u = de(t, "name", 3, null), d = de(t, "onfix", 3, () => {
  }), v = de(t, "fixing", 3, !1), h = de(t, "still", 3, !1), g = de(t, "back", 3, !1), b = de(t, "forward", 3, !1), _ = de(t, "onstep", 3, () => {
  }), p = de(t, "onreveal", 3, () => {
  }), x = de(t, "onclose", 3, () => {
  }), k = /* @__PURE__ */ $(Mt(document.documentElement.clientWidth)), R = /* @__PURE__ */ $(Mt(document.documentElement.clientHeight));
  const T = 84, E = 44, A = /* @__PURE__ */ B(() => n(k) < 640), L = /* @__PURE__ */ B(() => n(A) ? 64 : 28), O = /* @__PURE__ */ B(() => n(A) ? 12 : 72), P = /* @__PURE__ */ B(() => a().length > 1), F = /* @__PURE__ */ B(() => n(P) ? `${a().length} photos in this stack` : "One photo"), I = /* @__PURE__ */ B(() => a().findIndex((oe) => oe.id === s()));
  let j = /* @__PURE__ */ $(null), W = /* @__PURE__ */ $(Mt(/* @__PURE__ */ new Set()));
  const Z = /* @__PURE__ */ B(() => Math.max(0, n(k) - n(O) * 2)), me = /* @__PURE__ */ B(() => Math.max(0, n(R) - n(L) - T)), ne = /* @__PURE__ */ B(() => Hl(a(), n(Z), n(me)));
  let fe = /* @__PURE__ */ $(null);
  const ee = /* @__PURE__ */ B(() => _p(a(), n(fe))), ke = /* @__PURE__ */ B(() => n(ne).map((oe, Pe) => Pe === n(ee) ? Hl([a()[Pe]], n(Z), n(me))[0] : oe)), pe = /* @__PURE__ */ B(() => n(ee) >= 0 ? `${n(ee) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ B(() => a()[n(ee) >= 0 ? n(ee) : Math.max(0, n(I))]);
  function Ee(oe, Pe, Be) {
    const dt = oe.id === s() || Be === n(ee) ? o() : l().get(oe.id);
    return dt ? Yl(
      {
        x: dt.left - n(O),
        y: dt.top - n(he) - n(L),
        w: dt.width,
        h: dt.height
      },
      Pe
    ) : null;
  }
  let G = window.scrollY, he = /* @__PURE__ */ $(0);
  Tt(() => {
    o(), G = window.scrollY;
  });
  let Ae = /* @__PURE__ */ $(null);
  const se = /* @__PURE__ */ B(() => n(ce)?.id);
  Tt(() => {
    const oe = n(se);
    let Pe = !0;
    const Be = setTimeout(
      async () => {
        const dt = await c()(oe);
        Pe && w(Ae, dt, !0);
      },
      90
    );
    return () => {
      Pe = !1, clearTimeout(Be);
    };
  });
  const Se = 220, qe = 110, Ze = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let _e = /* @__PURE__ */ $(null), ze = null, Q = 0;
  const Ce = (oe) => n(j)?.querySelectorAll(".frame")[oe];
  function Xe() {
    ze?.cancel(), ze = null, w(_e, null);
  }
  async function nt(oe, Pe) {
    const Be = n(j).querySelector(".frames").getBoundingClientRect(), dt = Ce(oe).getBoundingClientRect();
    if (Xe(), w(fe, Pe, !0), Ze() || (w(_e, a()[oe].id, !0), await Hr(), !n(
      j
      // closed meanwhile
    ))) return;
    const Nt = {
      x: dt.left - Be.left,
      y: dt.top - Be.top,
      w: dt.width,
      h: dt.height
    }, un = Ce(oe)?.animate({ transform: [Yl(Nt, n(ke)[oe]) ?? "none", "none"] }, {
      duration: Se,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!un) return Xe();
    ze = un, un.onfinish = () => ze === un && Xe();
  }
  let He = !1;
  function Ie(oe, Pe) {
    n(We) || (He = Pe, nt(oe, { id: a()[oe].id, at: oe }), n(j).focus({ preventScroll: !0 }));
  }
  async function Ue() {
    const oe = n(ee);
    await nt(oe, null), He && n(j) && Ce(oe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function tt(oe) {
    const Pe = n(ee) + oe;
    Pe < 0 || Pe >= a().length || (Xe(), w(fe, { id: a()[Pe].id, at: Pe }, !0));
  }
  Tt(() => {
    n(ee), a().length < 2 && w(fe, null), Hr().then(() => {
      document.activeElement === document.body && n(j)?.focus({ preventScroll: !0 });
    });
  });
  const be = 1600;
  let Le = /* @__PURE__ */ $(!1), Ye = 0;
  function Ge() {
    w(Le, !1), clearTimeout(Ye), Ye = setTimeout(() => w(Le, !0), be);
  }
  const Ve = 220;
  let We = /* @__PURE__ */ $(!1), at = 0;
  function mt() {
    n(We) || (Xe(), w(he, window.scrollY - G), w(We, !0), at = setTimeout(x(), Ve));
  }
  function vt(oe, Pe = !1) {
    if (n(We)) return;
    if (n(ee) < 0) {
      _()(oe, Pe);
      return;
    }
    const Be = performance.now();
    Pe && Be - Q < qe || (Q = Be, tt(oe));
  }
  function lt(oe) {
    const Pe = [...n(j).querySelectorAll("button:not(:disabled)")].filter((Nt) => Nt.checkVisibility({ visibilityProperty: !0 })), Be = Pe.indexOf(document.activeElement), dt = Be >= 0 || document.activeElement === n(j);
    (oe.shiftKey ? Be > 0 : dt && Be < Pe.length - 1) || (oe.preventDefault(), Pe.at(oe.shiftKey ? -1 : 0)?.focus());
  }
  function wt(oe) {
    if (!(oe.altKey || oe.ctrlKey || oe.metaKey)) {
      if (oe.key === "Tab") {
        lt(oe);
        return;
      }
      if (oe.key === "Escape") {
        n(ee) >= 0 && !n(We) ? Ue() : mt();
        return;
      }
      if ((oe.key === "Enter" || oe.key === " ") && oe.target === n(j)) {
        if (oe.preventDefault(), oe.repeat || !n(P)) return;
        n(ee) >= 0 ? Ue() : Ie(Math.max(0, n(I)), !1);
        return;
      }
      oe.key !== "ArrowLeft" && oe.key !== "ArrowRight" || (oe.preventDefault(), vt(oe.key === "ArrowLeft" ? -1 : 1, oe.repeat));
    }
  }
  function At(oe) {
    oe.button !== 0 || !n(j).contains(oe.target) || oe.target.closest(".frame, .lane, .actions") || mt();
  }
  Pn(() => (n(j)?.focus(), Ge(), () => {
    ze?.cancel(), clearTimeout(Ye), clearTimeout(at);
  }));
  var D = Lp();
  zt("keydown", fn, wt), zt("pointerdown", fn, At), zt("pointermove", fn, Ge);
  let Y;
  Et(D, "", {}, { "--leave": "220ms" });
  var ge = f(D);
  let Re, Oe;
  it(ge, 31, a, (oe) => oe.id, (oe, Pe, Be) => {
    var dt = Tp();
    let Nt, un;
    var _t = f(dt);
    {
      var Cn = (hn) => {
        var Jt = xp(), jn = f(Jt);
        r(jn, () => n(Pe)), q(() => ae(Jt, "aria-label", n(Be) === n(ee) ? "Back to the whole stack" : `Enlarge photo ${n(Be) + 1} of ${a().length}${n(Be) === n(I) ? ", the cover" : ""}`)), V("click", Jt, (ar) => n(Be) === n(ee) ? Ue() : Ie(n(Be), ar.detail === 0)), S(hn, Jt);
      }, Zt = (hn) => {
        var Jt = kp(), jn = f(Jt);
        r(jn, () => n(Pe)), S(hn, Jt);
      };
      J(_t, (hn) => {
        n(P) ? hn(Cn) : hn(Zt, -1);
      });
    }
    var _r = m(_t, 2);
    {
      var Ur = (hn) => {
        var Jt = Mp();
        let jn;
        var ar = f(Jt);
        {
          var sr = (zn) => {
            var xn = Sp(), Fn = f(xn);
            Zs(Fn), S(zn, xn);
          }, ca = (zn) => {
            var xn = Ep(), Fn = f(xn);
            Zs(Fn), V("click", xn, () => d()("cover", n(Pe))), S(zn, xn);
          };
          J(ar, (zn) => {
            n(Be) === n(I) ? zn(sr) : zn(ca, -1);
          });
        }
        var Cr = m(ar, 2);
        q(() => jn = Fe(Jt, 1, "tools svelte-5g1i2z", null, jn, {
          small: n(ke)[n(Be)].w < 264,
          tiny: n(ke)[n(Be)].w < 130
        })), V("click", Cr, () => d()("remove", n(Pe))), S(hn, Jt);
      };
      J(_r, (hn) => {
        n(P) && u() && hn(Ur);
      });
    }
    q(
      (hn, Jt) => {
        Nt = Fe(dt, 1, "frame svelte-5g1i2z", null, Nt, hn), un = Et(dt, "", un, Jt);
      },
      [
        () => ({
          cover: n(Be) === n(I),
          large: n(Be) === n(ee),
          top: n(Pe).id === n(_e),
          flies: n(Be) === n(I) || l().has(n(Pe).id) || n(We) && n(Be) === n(ee)
        }),
        () => ({
          left: `${n(ke)[n(Be)].x ?? ""}px`,
          top: `${n(ke)[n(Be)].y ?? ""}px`,
          width: `${n(ke)[n(Be)].w ?? ""}px`,
          height: `${n(ke)[n(Be)].h ?? ""}px`,
          "--flight": Ee(n(Pe), n(ke)[n(Be)], n(Be))
        })
      ]
    ), xd(dt, () => dp, () => ({ duration: n(ee) >= 0 || Ze() ? 0 : 220 })), S(oe, dt);
  });
  var K = m(ge, 2);
  let le;
  var ve = f(K);
  {
    var Ne = (oe) => {
      var Pe = Ap(), Be = f(Pe);
      q(() => N(Be, n(pe))), S(oe, Pe);
    };
    J(ve, (oe) => {
      n(P) && oe(Ne);
    });
  }
  var X = m(ve, 2), we = f(X), Me = m(X, 2);
  {
    var Te = (oe) => {
      var Pe = Rp(), Be = Je(Pe);
      let dt;
      var Nt = f(Be);
      Zs(Nt);
      var un = m(Nt, 1, !0), _t = m(Be, 2), Cn = f(_t);
      q(() => {
        dt = Fe(Be, 1, "crown svelte-5g1i2z", null, dt, { on: n(ee) === n(I) }), ae(Be, "aria-disabled", n(ee) === n(I)), N(un, n(ee) === n(I) ? "Cover" : "Make cover"), N(Cn, n(A) ? "Take out" : "Take out of stack");
      }), V("click", Be, () => n(ee) !== n(I) && d()("cover", n(ce))), V("click", _t, () => d()("remove", n(ce))), S(oe, Pe);
    }, je = (oe) => {
      var Pe = Pp(), Be = m(f(Pe)), dt = f(Be);
      q(
        (Nt) => {
          Pe.disabled = !n(Ae)?.day, N(dt, Nt);
        },
        [() => n(Ae)?.day ? ht(n(Ae).count) : ""]
      ), V("click", Pe, () => i()(s())), S(oe, Pe);
    };
    J(Me, (oe) => {
      n(ee) >= 0 && u() ? oe(Te) : i() && oe(je, 1);
    });
  }
  var De = m(Me, 2);
  {
    var rt = (oe) => {
      var Pe = Cp();
      q(() => ae(Pe, "title", n(P) && n(ee) < 0 ? "Show the cover in its folder" : null)), V("click", Pe, () => p()(n(ce))), S(oe, Pe);
    };
    J(De, (oe) => {
      n(A) && n(ee) >= 0 || oe(rt);
    });
  }
  var $e = m(De, 2);
  {
    var Qe = (oe) => {
      var Pe = zp(), Be = f(Pe);
      q(() => N(Be, n(P) ? "Reset stack" : "Put back in stack")), V("click", Pe, () => d()("reset")), S(oe, Pe);
    }, te = /* @__PURE__ */ B(() => n(ee) < 0 && u() && (n(P) || mp(u())));
    J($e, (oe) => {
      n(te) && oe(Qe);
    });
  }
  sn(K, (oe) => ln?.(oe));
  var Ke = m(K, 2);
  let ot, pt;
  var Pt = f(Ke);
  sn(Pt, (oe) => ln?.(oe));
  var It = m(Ke, 2);
  let Dt, Xt;
  var Vt = f(It);
  sn(Vt, (oe) => ln?.(oe));
  var Ht = m(It, 2);
  let Lt;
  var nn = f(Ht);
  sn(nn, (oe) => ln?.(oe)), wn(D, (oe) => w(j, oe), () => n(j)), q(
    (oe) => {
      Y = Fe(D, 1, "glass pane svelte-5g1i2z", null, Y, {
        resting: n(Le),
        leaving: n(We),
        still: h(),
        fixing: v()
      }), ae(D, "aria-label", n(F)), Re = Fe(ge, 1, "frames svelte-5g1i2z", null, Re, { one: n(ee) >= 0, moving: n(_e) !== null }), Oe = Et(ge, "", Oe, { inset: `${n(L) ?? ""}px ${n(O) ?? ""}px 84px` }), le = Fe(K, 1, "glass actions svelte-5g1i2z", null, le, { narrow: n(A) }), N(we, oe), ot = Fe(Ke, 1, "lane svelte-5g1i2z", null, ot, { narrow: n(A) }), pt = Et(Ke, "", pt, {
        width: "44px",
        left: `${(n(A) ? n(O) : (n(O) - E) / 2) ?? ""}px`
      }), ae(Pt, "title", `${n(ee) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ae(Pt, "aria-label", n(ee) >= 0 ? "Previous in this stack" : "Previous"), Pt.disabled = n(ee) >= 0 ? n(ee) === 0 : !g(), Dt = Fe(It, 1, "lane svelte-5g1i2z", null, Dt, { narrow: n(A) }), Xt = Et(It, "", Xt, {
        width: "44px",
        right: `${(n(A) ? n(O) : (n(O) - E) / 2) ?? ""}px`
      }), ae(Vt, "title", `${n(ee) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ae(Vt, "aria-label", n(ee) >= 0 ? "Next in this stack" : "Next"), Vt.disabled = n(ee) >= 0 ? n(ee) === a().length - 1 : !b(), Lt = Et(Ht, "", Lt, {
        width: "44px",
        right: `${(n(A) ? n(O) : (n(O) - E) / 2) ?? ""}px`
      }), ae(nn, "title", n(ee) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ae)?.day ? Fr(n(Ae).day, n(A) ? "short" : "long") : ""
    ]
  ), V("click", Pt, () => vt(-1)), V("click", Vt, () => vt(1)), V("click", nn, mt), Kr(D, "clientWidth", (oe) => w(k, oe)), Kr(D, "clientHeight", (oe) => w(R, oe)), S(e, D), xt();
}
Rt(["click"]);
var Ip = /* @__PURE__ */ C('<span class="err svelte-uzy12d"> </span>'), Np = /* @__PURE__ */ C('<span class="muted svelte-uzy12d"> </span>'), jp = /* @__PURE__ */ C(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Fp = /* @__PURE__ */ C('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Dp(e, t) {
  yt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    w(a, !0), w(s, null);
    try {
      w(r, await Bt.probe(), !0);
    } catch (h) {
      w(s, String(h), !0);
    } finally {
      w(a, !1);
    }
  }
  var l = Fp(), c = f(l), i = f(c), u = m(c, 2);
  {
    var d = (h) => {
      var g = Ip(), b = f(g);
      q(() => N(b, n(s))), S(h, g);
    }, v = (h) => {
      var g = On(), b = Je(g);
      {
        var _ = (x) => {
          var k = Np(), R = f(k);
          q(
            (T) => N(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), S(x, k);
        }, p = (x) => {
          var k = jp(), R = f(k), T = f(R), E = m(R, 2), A = f(E);
          q(
            (L) => {
              N(T, L), N(A, n(r).command);
            },
            [() => ht(n(r).worklist)]
          ), S(x, k);
        };
        J(b, (x) => {
          n(r).worklist === 0 ? x(_) : x(p, -1);
        });
      }
      S(h, g);
    };
    J(u, (h) => {
      n(s) ? h(d) : n(r) && h(v, 1);
    });
  }
  q(() => {
    c.disabled = n(a), N(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), V("click", c, o), S(e, l), xt();
}
Rt(["click"]);
var Bp = /* @__PURE__ */ C("<button> </button>"), qp = /* @__PURE__ */ C('<p class="bad svelte-1xjbga"> </p>'), Hp = /* @__PURE__ */ C('<p class="muted svelte-1xjbga"> </p>'), Yp = /* @__PURE__ */ yn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Kp = /* @__PURE__ */ yn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Up = /* @__PURE__ */ yn('<circle cx="8" cy="8"></circle>'), Wp = /* @__PURE__ */ C('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Gp = /* @__PURE__ */ C('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Xp = /* @__PURE__ */ C(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Vp = /* @__PURE__ */ C('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Zp(e, t) {
  yt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(null);
  const i = /* @__PURE__ */ B(() => n(a)?.state === "running"), u = /* @__PURE__ */ B(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ B(() => n(a)?.steps.find((G) => G.state === "failed"));
  Tt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const G = await Bt.rebuildStatus();
      w(a, G, !0), w(o, null), G.state === "done" && G.started_at !== n(c) && (w(c, G.started_at, !0), t.oncomplete?.());
    } catch (G) {
      w(o, String(G), !0);
    }
  }
  Pn(() => {
    v();
  }), Tt(() => {
    if (!n(i)) return;
    const G = setInterval(v, 700);
    return () => clearInterval(G);
  });
  async function h() {
    w(s, !0), w(o, null);
    try {
      w(a, await Bt.rebuild(), !0);
    } catch (G) {
      w(o, String(G), !0);
    }
  }
  var g = Vp(), b = Je(g), _ = f(b), p = f(_), x = m(_, 2);
  {
    var k = (G) => {
      var he = Bp();
      let Ae;
      var se = f(he);
      q(() => {
        Ae = Fe(he, 1, "link svelte-1xjbga", null, Ae, { bad: n(a).state === "failed" }), N(se, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", he, () => w(s, !0)), S(G, he);
    };
    J(x, (G) => {
      n(a) && n(a).state !== "idle" && G(k);
    });
  }
  var R = m(b, 2), T = f(R), E = f(T), A = f(E), L = m(E, 2);
  {
    var O = (G) => {
      var he = qp(), Ae = f(he);
      q(() => N(Ae, n(o))), S(G, he);
    };
    J(L, (G) => {
      n(o) && G(O);
    });
  }
  var P = m(L, 2), F = f(P);
  {
    var I = (G) => {
      var he = an();
      q(() => N(he, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), S(G, he);
    }, j = (G) => {
      var he = an("The grid now matches your rules.");
      S(G, he);
    }, W = (G) => {
      var he = an("This can take a few minutes. You can close this and it carries on.");
      S(G, he);
    };
    J(F, (G) => {
      n(a)?.state === "failed" ? G(I) : n(a)?.state === "done" ? G(j, 1) : n(i) && G(W, 2);
    });
  }
  var Z = m(P, 2);
  {
    var me = (G) => {
      var he = Hp(), Ae = f(he);
      q(() => N(Ae, n(a).error)), S(G, he);
    };
    J(Z, (G) => {
      n(a)?.state === "failed" && G(me);
    });
  }
  var ne = m(Z, 2);
  it(ne, 21, () => n(a)?.steps ?? [], Yn, (G, he) => {
    var Ae = Gp(), se = f(Ae), Se = f(se), qe = f(Se);
    {
      var Ze = (be) => {
        var Le = Yp();
        S(be, Le);
      }, _e = (be) => {
        var Le = Kp();
        S(be, Le);
      }, ze = (be) => {
        var Le = Up();
        q(() => ae(Le, "r", n(he).state === "running" ? 4 : 2)), S(be, Le);
      };
      J(qe, (be) => {
        n(he).state === "done" ? be(Ze) : n(he).state === "failed" ? be(_e, 1) : be(ze, -1);
      });
    }
    var Q = m(se, 2), Ce = f(Q), Xe = m(Ce), nt = f(Xe), He = m(Q, 2), Ie = f(He), Ue = m(He, 2);
    {
      var tt = (be) => {
        var Le = Wp(), Ye = m(f(Le), 2), Ge = f(Ye);
        q(
          (Ve) => {
            Le.open = n(he).state === "failed", N(Ge, Ve);
          },
          [() => n(he).log.join(`
`)]
        ), S(be, Le);
      };
      J(Ue, (be) => {
        n(he).log.length && be(tt);
      });
    }
    q(() => {
      Fe(Ae, 1, Yo(n(he).state), "svelte-1xjbga"), N(Ce, r[n(he).name] ?? n(he).name), N(nt, `, ${n(he).state ?? ""}`), N(Ie, n(he).seconds === null ? "" : n(he).seconds + " s");
    }), S(G, Ae);
  });
  var fe = m(ne, 2);
  {
    var ee = (G) => {
      var he = Xp(), Ae = m(f(he), 6), se = f(Ae);
      q(() => N(se, `python -m photolib.restore_state ${n(u) ?? ""}`)), S(G, he);
    };
    J(fe, (G) => {
      n(u) && G(ee);
    });
  }
  var ke = m(fe, 2), pe = f(ke), ce = f(pe), Ee = m(pe, 2);
  yi(Ee), wn(R, (G) => w(l, G), () => n(l)), q(() => {
    _.disabled = n(i), N(p, n(i) ? "Applying…" : "Apply to grid"), N(A, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(ce, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), V("click", _, h), zt("close", R, () => w(s, !1)), V("click", R, (G) => G.target === n(l) && w(s, !1)), V("click", Ee, () => w(s, !1)), S(e, g), xt();
}
Rt(["click"]);
var Jp = /* @__PURE__ */ C('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Kl = /* @__PURE__ */ C("<option> </option>"), Qp = /* @__PURE__ */ C('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), $p = /* @__PURE__ */ C('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function eg(e, t) {
  yt(t, !0);
  let r = de(t, "candidate", 3, null), a = de(t, "saving", 3, !1), s = de(t, "counts", 3, null), o = de(t, "busy", 3, !1);
  const l = [
    "dir_segment",
    "dir_under",
    "ext",
    "root",
    "kind",
    "width",
    "height",
    "long_edge",
    "camera",
    "dims"
  ], c = {
    dir_segment: ["="],
    dir_under: ["="],
    ext: ["=", "in"],
    root: ["=", "in"],
    kind: ["=", "in", "is null"],
    width: ["=", "<=", ">", "is null"],
    height: ["=", "<=", ">", "is null"],
    long_edge: ["=", "<=", ">", "is null"],
    camera: ["="],
    dims: ["="]
  }, i = {
    dir_segment: "Folder name",
    dir_under: "Folder and below",
    ext: "File type",
    root: "Top folder",
    kind: "Kind",
    width: "Width",
    height: "Height",
    long_edge: "Long side",
    camera: "Camera info (1 yes, 0 no)",
    dims: "Exact size"
  }, u = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ B(() => r() ? c[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ B(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ B(() => (r()?.decision ?? "exclude") === "exclude"), b = /* @__PURE__ */ B(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const T = s().candidate_excluded_paths - s().excluded_paths, E = Nn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const A = `${ht(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${E})`;
    return T > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function _(T, E) {
    const A = { ...r(), [T]: E };
    if (T === "column") {
      const L = c[E] ?? ["="];
      L.includes(A.op) || (A.op = L[0]), A.value = d.has(E) ? 0 : "";
    }
    T === "op" && E === "is null" && (A.value = null), T === "value" && d.has(A.column) && (A.value = Number(E) || 0), t.onedit(A);
  }
  var p = On(), x = Je(p);
  {
    var k = (T) => {
      var E = Jp(), A = f(E), L = f(A), O = m(A, 2);
      q((P) => N(L, `Showing ${P ?? ""}.`), [() => Ss(r()).toLowerCase()]), V("click", O, function(...P) {
        t.onclear?.apply(this, P);
      }), S(T, E);
    }, R = (T) => {
      var E = $p(), A = f(E), L = f(A), O = f(L);
      O.value = O.__value = "exclude";
      var P = m(O);
      P.value = P.__value = "include";
      var F;
      ss(L);
      var I = m(L, 2);
      it(I, 21, () => l, Yn, (_e, ze) => {
        var Q = Kl(), Ce = f(Q), Xe = {};
        q(() => {
          N(Ce, i[n(ze)]), Xe !== (Xe = n(ze)) && (Q.value = (Q.__value = n(ze)) ?? "");
        }), S(_e, Q);
      });
      var j;
      ss(I);
      var W = m(I, 2);
      it(W, 21, () => n(v), Yn, (_e, ze) => {
        var Q = Kl(), Ce = f(Q), Xe = {};
        q(() => {
          N(Ce, u[n(ze)]), Xe !== (Xe = n(ze)) && (Q.value = (Q.__value = n(ze)) ?? "");
        }), S(_e, Q);
      });
      var Z;
      ss(W);
      var me = m(W, 2);
      {
        var ne = (_e) => {
          var ze = Qp();
          q(() => Ir(ze, r().value ?? "")), V("input", ze, (Q) => _("value", Q.currentTarget.value)), S(_e, ze);
        };
        J(me, (_e) => {
          n(h) && _e(ne);
        });
      }
      var fe = m(me, 2), ee = f(fe);
      ee.value = ee.__value = "end";
      var ke = m(ee);
      ke.value = ke.__value = "0";
      var pe;
      ss(fe);
      var ce = m(A, 2), Ee = f(ce), G = f(Ee), he = f(G), Ae = m(G, 2), se = f(Ae), Se = m(Ee, 2), qe = f(Se), Ze = m(Se, 2);
      q(
        (_e, ze, Q) => {
          F !== (F = r().decision ?? "exclude") && (L.value = (L.__value = r().decision ?? "exclude") ?? "", Ha(L, r().decision ?? "exclude")), j !== (j = r().column) && (I.value = (I.__value = r().column) ?? "", Ha(I, r().column)), Z !== (Z = r().op) && (W.value = (W.__value = r().op) ?? "", Ha(W, r().op)), pe !== (pe = _e) && (fe.value = (fe.__value = _e) ?? "", Ha(fe, _e)), N(he, n(b)), ae(Ae, "title", ze), N(se, Q), Se.disabled = a(), N(qe, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Bh(r()),
          () => Ss(r())
        ]
      ), V("change", L, (_e) => _("decision", _e.currentTarget.value)), V("change", I, (_e) => _("column", _e.currentTarget.value)), V("change", W, (_e) => _("op", _e.currentTarget.value)), V("change", fe, (_e) => _("at", _e.currentTarget.value)), V("click", Se, function(..._e) {
        t.onconfirm?.apply(this, _e);
      }), V("click", Ze, function(..._e) {
        t.onclear?.apply(this, _e);
      }), S(T, E);
    };
    J(x, (T) => {
      r() && t.screen.rule === !1 ? T(k) : r() && T(R, 1);
    });
  }
  S(e, p), xt();
}
Rt(["click", "change", "input"]);
var tg = /* @__PURE__ */ C('<span class="svelte-aof9c2"> </span>'), ng = /* @__PURE__ */ C('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), rg = /* @__PURE__ */ C('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), ag = /* @__PURE__ */ C('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function sg(e, t) {
  yt(t, !0);
  let r = de(t, "rules", 19, () => []), a = de(t, "unmatched", 3, null), s = de(t, "busy", 3, !1);
  var o = ag(), l = f(o), c = m(f(l));
  {
    var i = (_) => {
      var p = tg(), x = f(p);
      q(() => N(x, r().length)), S(_, p);
    };
    J(c, (_) => {
      r().length && _(i);
    });
  }
  var u = m(l, 2), d = f(u), v = m(u, 2), h = f(v);
  it(h, 19, r, (_) => _.id, (_, p, x) => {
    var k = ng(), R = f(k), T = f(R), E = m(R, 2), A = f(E), L = m(E, 2);
    let O;
    var P = f(L), F = m(L, 2), I = f(F), j = m(F, 2), W = f(j), Z = m(W, 2), me = m(Z, 2);
    q(
      (ne, fe, ee) => {
        N(T, n(x) + 1), ae(E, "title", n(p).predicate), N(A, ne), O = Fe(L, 1, "dec svelte-aof9c2", null, O, { exclude: n(p).decision === "exclude" }), N(P, n(p).decision === "exclude" ? "Exclude" : "Keep"), N(I, `${fe ?? ""} files · ${ee ?? ""}`), W.disabled = s() || n(x) === 0, ae(W, "aria-label", `Move rule ${n(x) + 1} up`), Z.disabled = s() || n(x) === r().length - 1, ae(Z, "aria-label", `Move rule ${n(x) + 1} down`), me.disabled = s(), ae(me, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => Ss(n(p).term),
        () => ht(n(p).paths),
        () => Nn(n(p).bytes)
      ]
    ), V("click", W, () => t.onmove(n(p), n(x) - 1)), V("click", Z, () => t.onmove(n(p), n(x) + 1)), V("click", me, () => t.ondelete(n(p))), S(_, k);
  });
  var g = m(h, 2);
  {
    var b = (_) => {
      var p = rg(), x = m(f(p), 6), k = f(x);
      q((R, T) => N(k, `${R ?? ""} files · ${T ?? ""}`), [
        () => ht(a().paths),
        () => Nn(a().bytes)
      ]), S(_, p);
    };
    J(g, (_) => {
      a() && _(b);
    });
  }
  q(() => N(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), S(e, o), xt();
}
Rt(["click"]);
function Ts(e) {
  return e.k ?? e.s;
}
function va(e) {
  const t = e.m ?? [e];
  return {
    key: Ts(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function og(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || lg(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function lg(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Ul(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Js(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function ig(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function cg(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Mc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Mc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function ug(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return cg(e) + `
` + r;
}
function dg() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, v, h = null, g = !1, b = rr) {
      (!(u === a && d === s && h === o && g === l && b === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = g, c = b), e = i, !(a <= 0) && (r = To(t, e, r, a, v, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = An(t, i, i);
      return u ? tr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => t[Tc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = An(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, v) => fg({ rows: t, items: e, width: a, look: s }, i, u, d, v)
  };
}
function Tc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function fg({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = Tc(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const h = Ar(e[d], t, r, a)[s - e[d].from], g = c ?? h.x + h.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const b = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: Ar(e[v], t, r, a).reduce(
    (x, k) => b(k) < b(x) ? k : x
  ).index, goal: g };
  function p(x) {
    return An(e, x, x)[0];
  }
}
function hg(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: _, top: p }, x) => {
    if (!_) return;
    const k = _.slice(0, 4);
    s.at(-1)?.year !== k && s.push({ year: k, held: [] }), s.at(-1).held.push({ day: _, top: p, end: Math.max(p, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const v = d ? s.find((_) => _.year === a) ?? s[0] : null, h = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let g = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((_) => {
    const p = { year: _.year, y: g, tall: u + (_ === v ? 12 * i : 0), slots: Array(12).fill(null) }, x = _ === v ? i : Math.max(0, u - i) / 12;
    for (const k of _.held) {
      const R = Number(k.day.slice(5, 7)) - 1, T = l ? 11 - R : R;
      p.slots[T] = { ...k, y: g + i + T * x, tall: x };
    }
    return g += p.tall, p;
  }), pitch: i, named: d, newest: l };
}
function Qs({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var vg = /* @__PURE__ */ C("<b> </b>"), pg = /* @__PURE__ */ C("<div><span> </span> <!></div>"), gg = /* @__PURE__ */ C('<div role="presentation" aria-hidden="true"></div>');
function mg(e, t) {
  yt(t, !0);
  let r = de(t, "months", 19, () => []), a = de(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ $(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ $(
    0
    // the edge, in px
  ), c = /* @__PURE__ */ $(
    null
    // the pointer, down the edge
  ), i = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ $(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ B(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ B(() => hg(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ B(() => n(h).rungs), b = /* @__PURE__ */ B(() => n(c) === null || !n(g).length ? null : Qs(n(h), n(c))), _ = /* @__PURE__ */ B(() => {
    const I = Array.from({ length: 12 }, (j, W) => Yd(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? I.reverse() : I;
  });
  Tt(() => {
    const I = n(o)?.slice(0, 4);
    if (n(i) || !I) return;
    const j = setTimeout(() => w(d, I, !0), s);
    return () => clearTimeout(j);
  });
  let p = null;
  Tt(() => {
    a() || !r().length || (p = null, Gt(k));
  });
  function x({ day: I, top: j }) {
    window.scrollTo(0, j), p = { day: I, y: window.scrollY }, k();
  }
  function k() {
    p?.y !== window.scrollY && (p = null);
    const I = p ? p.day : t.dayAt(window.scrollY);
    I !== void 0 && I?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, I, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Tt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), Pn(() => (window.addEventListener("scroll", k, { passive: !0 }), () => window.removeEventListener("scroll", k)));
  const R = (I) => Math.max(0, Math.min(n(l), I.clientY - I.currentTarget.getBoundingClientRect().top));
  function T(I) {
    I.button !== 0 || !n(g).length || (I.preventDefault(), I.currentTarget.setPointerCapture(I.pointerId), w(i, !0), w(c, R(I), !0), x(Qs(n(h), n(c))));
  }
  function E(I) {
    const j = n(c);
    w(c, R(I), !0), n(i) && n(c) !== j && x(Qs(n(h), n(c)));
  }
  function A(I) {
    w(i, !1), w(c, null), I.pointerType !== "mouse" && w(u, !1);
  }
  function L() {
    n(i) || (w(u, !1), w(c, null));
  }
  var O = gg();
  let P, F;
  it(O, 21, () => r().length > 1 ? n(g) : [], (I) => I.year, (I, j) => {
    const W = /* @__PURE__ */ B(() => n(o)?.startsWith(n(j).year));
    var Z = pg();
    let me, ne;
    var fe = f(Z);
    let ee;
    var ke = f(fe), pe = m(fe, 2);
    it(pe, 17, () => n(j).slots, Yn, (ce, Ee, G) => {
      var he = vg();
      let Ae;
      Et(he, "", {}, { "--slot": G + 1 });
      var se = f(he);
      q(
        (Se) => {
          Ae = Fe(he, 1, "svelte-13u5rpl", null, Ae, Se), N(se, n(Ee) ? n(_)[G] : "");
        },
        [
          () => ({
            none: !n(Ee),
            here: n(W) && n(Ee)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Ee) && n(Ee).day === n(b)?.day
          })
        ]
      ), S(ce, he);
    }), q(
      (ce, Ee) => {
        me = Fe(Z, 1, "rung svelte-13u5rpl", null, me, { open: n(h).named && n(j).year === n(d) }), ne = Et(Z, "", ne, { "--y": `${n(j).y ?? ""}px` }), ee = Fe(fe, 1, "svelte-13u5rpl", null, ee, ce), N(ke, Ee);
      },
      [
        () => ({
          here: n(W),
          aim: n(b)?.day.startsWith(n(j).year)
        }),
        () => n(j).year.slice(2)
      ]
    ), S(I, Z);
  }), q(() => {
    P = Fe(O, 1, "edge svelte-13u5rpl", null, P, { using: n(u) }), ae(O, "hidden", a()), F = Et(O, "", F, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), zt("pointerenter", O, () => w(u, !0)), V("pointerdown", O, T), V("pointermove", O, E), V("pointerup", O, A), zt("pointercancel", O, A), zt("pointerleave", O, L), Kr(O, "clientHeight", (I) => w(l, I)), S(e, O), xt();
}
Rt(["pointerdown", "pointermove", "pointerup"]);
const bg = 1.25, _g = 0.985, wg = 1.18, yg = 1.12, Co = 260, $s = 26;
function xg({ size: e, speed: t }, r, a) {
  const s = a / 1e3, o = Math.log(e / r), l = (t + $s * o) * s, c = Math.exp(-$s * s), i = (o + l) * c, u = (t - $s * l) * c;
  return Math.abs(i) < 4e-4 && Math.abs(u) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(i), speed: u };
}
function kg({ size: e, speed: t, target: r, drawn: a, still: s, jumped: o }) {
  if (a === r) return null;
  if (s || o) return r;
  const l = e * Math.exp(t * Co / 2e3), c = e * Math.exp(t * Co / 1e3);
  return e > a * bg ? Math.max(e, Math.min(r, c)) : l < a * _g ? Math.min(e / wg, c / 1.08) : null;
}
const Sg = (e, t) => Math.max(e / t, t / e) > yg;
function Eg(e) {
  const t = Math.min(1, Math.max(0, e / Co));
  return t * t * (3 - 2 * t);
}
function Mg({ middle: e, y: t, scale: r, whole: a, head: s, foot: o, vh: l }) {
  return Math.min(s, Math.max(l - o - a * r, t - e * r));
}
function Tg(e, t, r, a) {
  const s = (b, _) => {
    const p = b.rows[_];
    return Ar(p, b.items, b.width, b.look).map(({ index: x, x: k, w: R, dy: T }) => ({
      index: x,
      x: k,
      y: p.top + T,
      w: R,
      h: p.height - T,
      top: p.top
    }));
  }, o = An(e.rows, ...r), l = An(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Ag(e.rows, t.rows, c, i), v = [], h = (b, [_, p]) => b.top + b.height >= _ && b.top <= p;
  for (const [b, _] of u) {
    if (!h(e.rows[b], r) && !h(t.rows[_], a)) continue;
    const p = s(e, b), x = s(t, _), k = Math.max(p[0].index, x[0].index), R = Math.min(p[p.length - 1].index, x[x.length - 1].index), T = (E, A) => E[A - E[0].index];
    for (const E of p) {
      const { index: A } = E, L = A >= k && A <= R, O = A < k ? k : R, P = L ? T(x, A) : Wl(E, T(p, O), T(x, O));
      v.push({ index: A, a: E, b: P, fade: L ? 0 : -1 });
    }
    for (const E of x) {
      const { index: A } = E;
      if (A >= k && A <= R) continue;
      const L = A < k ? k : R;
      v.push({ index: A, a: Wl(E, T(x, L), T(p, L)), b: E, fade: 1 });
    }
  }
  const g = (b, _, p, x, k) => {
    const [R, T] = zo(b.rows, c, i);
    for (let E = R; E <= T; E++) {
      if (x.has(E) || !h(b.rows[E], p)) continue;
      const A = Rg(b, _, x, E);
      for (const L of s(b, E)) {
        const O = A(L);
        v.push({ index: L.index, a: k < 0 ? L : O, b: k < 0 ? O : L, fade: k });
      }
    }
  };
  return g(e, t, r, u, -1), g(t, e, a, d, 1), v;
}
function zo(e, t, r) {
  const a = (s) => {
    let o = 0, l = e.length - 1;
    for (; o < l; ) {
      const c = o + l >> 1;
      e[c].to <= s ? o = c + 1 : l = c;
    }
    return o;
  };
  return [a(t), a(r - 1)];
}
function Ag(e, t, r, a) {
  const [s, o] = zo(e, r, a), [l, c] = zo(t, r, a), i = [];
  for (let v = s, h = l; v <= o && h <= c; ) {
    const g = Math.min(e[v].to, t[h].to) - Math.max(e[v].from, t[h].from);
    g > 0 && i.push({ i: v, j: h, both: g }), e[v].to < t[h].to ? v++ : h++;
  }
  i.sort((v, h) => h.both - v.both);
  const u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  for (const { i: v, j: h } of i)
    u.has(v) || d.has(h) || (u.set(v, h), d.set(h, v));
  return { ofA: u, ofB: d };
}
function Wl(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Rg(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = a + h; e.rows[g] && Math.abs(g - a) < 12; g += h)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, v = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (h) => ({
    x: t.centre + (h.x - e.centre) * s,
    y: v + (h.y - c) * s,
    w: h.w * s,
    h: h.h * s,
    top: v + (h.top - c) * s
  });
}
const ea = 256, Gl = ea * ea / 2, pa = 256, Pg = 128, Cg = 64, Xl = 2, zg = 2, Lg = 5e3, Og = 8, Ig = 16, Ng = 4, jg = 5, Vl = 1, Zl = [4, 4, 4, 4, 3, 2], eo = 21, Fg = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Dg = 3, Bg = 12, qg = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform vec3 from; // how much larger than packed, and how far across and down
uniform vec3 to;
uniform float turn; // how far on the way there, 0 to 1
uniform float spread; // above 0, shadows are being drawn and not photographs
flat out float seen;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec4 box = mix(
    vec4(here.xy * from.x + from.yz, here.zw * from.x),
    vec4(there.xy * to.x + to.yz, there.zw * to.x), turn);
  float drawn = mix(parts.x * from.x, parts.y * to.x, turn);
  float layer = look.x;
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(drawn, look.y * 2.0) : drawn;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && look.z < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * mix(crops.xy, crops.zw, turn) + 0.5, layer);
  deep = look.z;
  seen = look.w < 0.0 ? 1.0 - turn : look.w > 0.0 ? turn : 1.0;
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, Hg = `#version 300 es
#define SIDE ${ea}.0
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
flat in float seen;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
uniform float frame;
out vec4 ink;
// The pictures have no smaller copies of themselves, so where one is drawn well under its own
// size a pixel is the mean of four looks at it. One look would leave gaps, and they shimmer
// as the picture shrinks.
vec3 picture() {
  highp vec2 across = dFdx(at.xy);
  highp vec2 down = dFdy(at.xy);
  highp float most = max(length(across), length(down)) * SIDE;
  highp float reach = clamp(most - 1.0, 0.0, 1.0);
  if (reach == 0.0) return texture(sheet, at).rgb;
  highp vec2 a = (across * 0.375 + down * 0.125) * reach;
  highp vec2 b = (down * 0.375 - across * 0.125) * reach;
  return 0.25 * (texture(sheet, vec3(at.xy + a, at.z)).rgb + texture(sheet, vec3(at.xy - a, at.z)).rgb
    + texture(sheet, vec3(at.xy + b, at.z)).rgb + texture(sheet, vec3(at.xy - b, at.z)).rgb);
}
highp float outside(highp vec2 p) {
  highp vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  highp float edge = outside(spot);
  if (spread > 0.0) {
    float clear = 1.0;
    for (int i = 0; i < 2; i++) {
      highp float far = outside(spot - vec2(0.0, drops[i].x * px)) / (drops[i].y * px);
      clear *= 1.0 - drops[i].z / (1.0 + exp(1.7 * far)); // near enough a blurred edge
    }
    float line = rim.a * clamp(0.5 - edge + px, 0.0, 1.0);
    ink = vec4(rim.rgb * line, line) + vec4(shadow, 1.0) * (1.0 - clear) * (1.0 - line);
    ink *= seen;
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : picture();
  if (deep >= 0.0) {
    if (frame > 0.0) c = mix(c, vec3(0.965, 0.957, 0.937), clamp(0.5 + edge + frame, 0.0, 1.0));
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function Jl(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Ql(e, t, { x: r, y: a, w: s, h: o }) {
  return yc(e, t, s, o).map(({ rest: l }) => {
    const c = -l.y - o * (1 - l.s) / 2;
    return {
      x: r + s * (1 - l.s) / 2,
      y: a - c,
      w: s * l.s,
      h: o * l.s,
      shown: c + 6
    };
  });
}
function Yg(e, t, r, a, s) {
  const o = s ? r - t * (1 + Vl) : t * Vl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Kg(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, qg], [e.FRAGMENT_SHADER, Hg]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Ug(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Kg(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, b = !1, _ = !1;
  a.useProgram(o);
  const p = (be) => a.getUniformLocation(o, be), x = p("size"), k = p("from"), R = p("to"), T = p("turn"), E = p("spread");
  a.uniform3f(k, 1, 0, 0);
  const A = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, A);
  for (const be of Zl.keys())
    a.enableVertexAttribArray(be), a.vertexAttribDivisor(be, 1);
  a.enable(a.BLEND);
  const L = [];
  let O = 0, P = !1, F = 0, I = 0;
  function j() {
    for (; !_ && !b && !P && O < Xl && O + L.length < Xl + zg; ) {
      const be = t.next(Cg);
      if (!be.length) break;
      for (const Le of be) d.add(Le);
      Z(be);
    }
    _ || O || L.length || (v.size && !b && !I && F < Og && (I = setTimeout(W, Lg * 2 ** Math.min(F++, 4))), t.idle());
  }
  function W() {
    clearTimeout(I), I = 0, P = !1;
    for (const be of v) d.delete(be);
    v.clear(), j();
  }
  async function Z(be) {
    O++;
    try {
      const Le = await fetch("/g?s=" + be.join("."));
      if (!Le.ok) throw new Error(String(Le.status));
      const Ye = new Uint8Array(await Le.arrayBuffer()), Ge = be.filter((Ve, We) => Ye[We] === 1);
      Ge.length && (L.push({ hashes: Ge, data: Ye.subarray(be.length) }), F = 0), be.forEach((Ve, We) => Ye[We] === 1 || v.add(Ve));
    } catch {
      for (const Le of be) v.add(Le);
      P = !0;
    }
    O--, !_ && (L.length && fe(), j());
  }
  const me = [];
  let ne = 0;
  function fe() {
    !ne && !_ && (ne = requestAnimationFrame(ee));
  }
  function ee() {
    if (ne = 0, _) return;
    for (; me.length && a.getSyncParameter(me[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(me.shift());
    const be = performance.now() + 2;
    let Le = !1;
    for (; L.length && !b && me.length < Ng && performance.now() < be; ) {
      const Ye = L[0], Ge = g % pa;
      if (Ge === 0 && !ke()) break;
      const Ve = Math.min(Ig, Ye.hashes.length, pa - Ge);
      a.bindTexture(c, h[Math.floor(g / pa)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        Ge,
        ea,
        ea,
        Ve,
        l,
        Ye.data.subarray(0, Ve * Gl)
      );
      for (const We of Ye.hashes.splice(0, Ve))
        u.set(We, g++), Ae.has(We) && (se = !0);
      Ye.data = Ye.data.subarray(Ve * Gl), Ye.hashes.length || L.shift(), me.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Le = !0;
    }
    b && (L.length = 0), Le && t.arrived(), L.length && fe(), j();
  }
  function ke() {
    if (h.length >= Pg)
      return b = !0, !1;
    const be = a.createTexture();
    return a.bindTexture(c, be), a.texStorage3D(c, 1, l, ea, ea, pa), a.getError() !== a.NO_ERROR ? (a.deleteTexture(be), b = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(be), !0);
  }
  let pe = 0, ce = 0, Ee = 0, G = 0, he = !0;
  const Ae = /* @__PURE__ */ new Set();
  let se = !1, Se = "", qe = null;
  function Ze(be) {
    const Le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Le === Se && qe === (be === "framed") && !he) return !1;
    Se = Le, qe = be === "framed";
    const { rim: Ye, ink: Ge, drops: Ve, shine: We, dim: at } = Fg[Se];
    return a.uniform1f(p("px"), G), a.uniform4fv(p("rim"), Ye), a.uniform3fv(p("shadow"), Ge), a.uniform3fv(p("drops"), Ve), a.uniform1f(p("shine"), We), a.uniform1f(p("dim"), at), a.uniform1f(p("frame"), qe ? Dg * G : 0), !0;
  }
  function _e(be, Le, Ye) {
    Le === ce && be === Ee && Ye === G || (ce = Le, Ee = be, G = Ye, r.width = Math.round(be * Ye), r.height = Math.round(Le * Ye), r.style.width = be + "px", r.style.height = Le + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), he = !0);
  }
  function ze({ rows: be, items: Le, width: Ye, look: Ge, top: Ve, upward: We, vh: at, whole: mt, between: vt }) {
    if (_ || Ye <= 0) return;
    const lt = window.devicePixelRatio || 1, wt = Math.min(at * jg, Math.ceil(mt), Math.floor(i / lt));
    if (r.hidden = wt <= 0, r.hidden) return;
    _e(Ye, wt, lt), Ze(Ge) && (he = !0);
    const At = Yg(Ve, at, ce, mt, We), D = Ve - pe < at * (We ? 2 : 0.25) && pe > 0 || pe + ce - Ve - at < at * (We ? 0.25 : 2) && pe + ce < mt;
    if (!he && (!D || At === pe)) return;
    he = !1, pe = At, r.style.transform = "translateY(" + pe + "px)", Ae.clear(), se = !1;
    const Y = [], ge = vt(pe, pe + ce);
    for (let Oe = ge ? ge[0] : 0; ge && Oe <= ge[1]; Oe++) {
      const { top: K, height: le } = be[Oe];
      for (const { index: ve, x: Ne, w: X, dy: we } of Ar(be[Oe], Le, Ye, Ge)) {
        const Me = { x: Ne, y: K + we, w: X, h: le - we };
        Y.push({ index: ve, a: Me, b: Me, fade: 0 });
      }
    }
    const Re = Q(Y, Le, Ge, pe, pe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, A), a.bufferData(a.ARRAY_BUFFER, Re.data, a.STREAM_DRAW), Ce(Re);
  }
  function Q(be, Le, Ye, Ge, Ve) {
    const We = G, at = [[], []];
    let mt = 0;
    const vt = (D, Y, ge, Re, Oe, K, le) => {
      let ve = u.get(D.s);
      ve === void 0 && (Ae.add(D.s), ve = u.get(Y.s), D = Y);
      const Ne = ve === void 0 ? 0 : Math.floor(ve / pa), [X, we] = Jl(D, Re.w, Re.h), [Me, Te] = Re === Oe ? [X, we] : Jl(D, Oe.w, Oe.h), je = at[le ? 0 : 1][Math.max(0, K)] ??= /* @__PURE__ */ new Map();
      let De = je.get(Ne);
      De || je.set(Ne, De = []), De.push(
        Re.x * We,
        (Re.y - Ge) * We,
        Re.w * We,
        Re.h * We,
        Oe.x * We,
        (Oe.y - Ve) * We,
        Oe.w * We,
        Oe.h * We,
        X,
        we,
        Me,
        Te,
        ve === void 0 ? -1 : ve % pa,
        (K < 0 ? 3 : 5) * We,
        K,
        le,
        ge[0],
        ge[1],
        ge[2],
        Math.min(Re.shown ?? Re.h, Re.h) * We,
        Math.min(Oe.shown ?? Oe.h, Oe.h) * We
      ), mt++;
    };
    for (const { index: D, a: Y, b: ge, fade: Re } of be) {
      const Oe = Le[D], K = u.has(Oe.s) ? [0, 0, 0] : t.colour(Oe);
      if (!K) {
        Ae.add(Oe.s);
        continue;
      }
      const le = Ao(Ye, Oe);
      if (vt(Oe, Oe, K, Y, ge, le.length ? 0 : -1, Re), !le.length) continue;
      const ve = Ql(Ye, le.length, Y), Ne = Y === ge ? ve : Ql(Ye, le.length, ge);
      le.forEach((X, we) => vt(X, Oe, K, ve[we], Ne[we], we + 1, Re));
    }
    for (const D of at) D.reverse();
    const lt = new Float32Array(mt * eo);
    let wt = 0;
    for (const D of at.flat())
      for (const Y of D?.values() ?? [])
        lt.set(Y, wt), wt += Y.length;
    const At = at.map(
      (D) => D.filter(Boolean).map(
        (Y) => [...Y].map(([ge, Re]) => ({ texture: ge, floats: Re.length }))
      )
    );
    return { data: lt, passes: At };
  }
  function Ce({ passes: be }) {
    let Le = 0;
    for (const Ye of be)
      for (const Ge of Ye) {
        Ye.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, Bg * G), Xe(Le, Ge.reduce((Ve, { floats: We }) => Ve + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, 0);
        for (const { texture: Ve, floats: We } of Ge)
          a.bindTexture(c, h[Ve] ?? null), Xe(Le, We), Le += We;
      }
  }
  function Xe(be, Le) {
    let Ye = be * 4;
    Zl.forEach((Ge, Ve) => {
      a.vertexAttribPointer(Ve, Ge, a.FLOAT, !1, eo * 4, Ye), Ye += Ge * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Le / eo);
  }
  const nt = a.createBuffer();
  let He = null;
  function Ie(be, Le, Ye, { width: Ge, top: Ve, vh: We }) {
    if (_) return;
    const at = window.devicePixelRatio || 1;
    r.hidden = !1, _e(Ge, Math.max(ce, We), at), (Ve < pe || Ve + We > pe + ce) && (pe = Ve < pe ? Ve : Ve + We - ce, r.style.transform = "translateY(" + pe + "px)"), Ze(be.look), he = !0, a.bindBuffer(a.ARRAY_BUFFER, nt), (He?.near !== be.near || se) && (Ae.clear(), se = !1, He = { near: be.near, set: Q(be.near, be.items, be.look, ...be.down) }, a.bufferData(a.ARRAY_BUFFER, He.set.data, a.STATIC_DRAW)), [k, R].forEach((mt, vt) => {
      const { scale: lt, across: wt, pan: At } = Le[vt];
      a.uniform3f(mt, lt, wt * at, (At + Ve - pe) * at);
    }), a.uniform1f(T, Ye), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((pe + ce - Ve - We) * at), r.width, Math.ceil(We * at) + 1), Ce(He.set), a.disable(a.SCISSOR_TEST);
  }
  function Ue() {
    He = null, a.uniform3f(k, 1, 0, 0), a.uniform1f(T, 0), he = !0;
  }
  function tt() {
    _ = !0, clearTimeout(I), cancelAnimationFrame(ne), L.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (tt(), t.lost());
  }), e.prepend(r), {
    paint: ze,
    glide: Ie,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: Ue,
    /** Whether a photograph's picture is here to draw. */
    has: (be) => u.has(be),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (be) => d.has(be),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      F = 0, P ? W() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      he = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return se && (he = !0), se;
    },
    destroy() {
      tt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $l = 2500, Wg = 6e4, ei = 2, Gg = 200, ti = 0.5, Xg = 2, Vg = 2, Zg = 3e3, Jg = 4, ni = 1, to = 2, ri = 4, Qg = 3e7, ai = 1.2, no = 110, $g = 40, e1 = 2200, si = 120, t1 = 450, Zn = /* @__PURE__ */ new WeakMap();
function n1(e) {
  return Zn.get(e).photo.getBoundingClientRect();
}
function r1(e) {
  const { cards: t } = Zn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function a1(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, v = 0, h = r.look ?? "plain", g = r.order ?? null, b = r.beside ?? !1, _ = r.tall ?? rr, p = 0, x = null, k = null, R = null, T = null, E = !1, A = !1, L = 0, O = 0, P = 0, F = r.onState || (() => {
  }), I = !0, j = 0, W = !1, Z = !1;
  function me(y) {
    if (L <= 0) return;
    const z = s.length, H = te ? te.began : _;
    if (v = To(s, a, v, L, y, h, g, b, H), s.length > z) {
      const U = s[s.length - 1];
      p = U.top + U.height + qt;
      for (const ie of s.slice(z)) o.push(...Il(ie, a, L, h));
    }
    fe();
  }
  function ne() {
    if (k === null || E || L <= 0 || v >= k) return 0;
    const y = s.length ? v / s.length : Math.max(1, L / _), z = s.length ? p / s.length : _ + qt, H = Math.round((k - v) / y * z);
    return Math.max(0, Math.min(H, Qg - p));
  }
  function fe() {
    e.style.height = p + ne() + "px", t.style.top = Math.max(0, p - 1) + "px";
  }
  function ee() {
    return window.scrollY - e.offsetTop;
  }
  function ke(y) {
    for (const ie of [i, c])
      for (let ue = ie.length - 1; ue >= 0; ue--)
        if (ie[ue].classList.contains("stacked") === y) return ie.splice(ue, 1)[0];
    const z = document.createElement("div");
    z.className = y ? "tile stacked" : "tile", z.tabIndex = -1;
    const H = document.createElement("div");
    H.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => z.classList.add("loaded")), U.addEventListener("error", () => z.classList.add("missing")), H.appendChild(U), z.appendChild(H), Zn.set(z, { img: U, photo: H, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(z), z;
  }
  function pe(y, z, H = !1) {
    const U = Zn.get(z);
    for (const ie of [U.img, ...U.cards.map((ue) => ue.firstChild)])
      ie.complete || ie.removeAttribute("src");
    if (U.asked = !1, z.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(y), U.kept = H && !z.contains(document.activeElement), U.kept) {
      i.push(z);
      return;
    }
    z.remove(), c.push(z);
  }
  function ce(y) {
    const z = Zn.get(y);
    if (!z.asked) return;
    z.cards.slice(0, z.frames.length).every((U) => U.firstChild.complete) && y.classList.add("dealt");
  }
  function Ee(y, z) {
    const H = Zn.get(y);
    for (; H.cards.length < z; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const ie = document.createElement("img");
      ie.decoding = "async", ie.draggable = !1, ie.fetchPriority = "low", ie.addEventListener("load", () => {
        U.classList.add("in"), ce(y);
      }), ie.addEventListener("error", () => ce(y)), U.appendChild(ie), y.insertBefore(U, y.firstChild), U.style.setProperty("--deep", String(H.cards.length + 1)), H.cards.push(U);
    }
    H.tally || (H.tally = document.createElement("span"), H.tally.className = "tally-chip", H.tally.textContent = "0", H.photo.appendChild(H.tally));
  }
  function G(y, z, H, U, ie) {
    const ue = Zn.get(y);
    H.length && Ee(y, H.length), y.classList.remove("dealt"), ue.frames = H, ue.w = U, ue.h = ie;
    for (const ye of ue.cards)
      ye.hidden || (ye.hidden = !0, ye.className = "print");
    ue.tally && (ue.tally.firstChild.data = String(z.n));
  }
  function he(y, z) {
    const H = yc(h, y.frames.length, y.w, y.h);
    y.frames.forEach((U, ie) => {
      const ue = y.cards[ie];
      ue.dataset.id = String(U.id), ue.className = z ? "print" : "print prompt", ue.style.setProperty("--rest", Ae(H[ie].rest)), ue.style.setProperty("--open", Ae(H[ie].open)), ue.hidden = !1, ue.firstChild.src = "/t/" + U.s + ".webp";
    });
  }
  const Ae = ({ y, s: z }) => `translateY(${y.toFixed(2)}px) scale(${z.toFixed(4)})`;
  let se = 0;
  function Se(y = ee()) {
    if (clearTimeout(se), se = 0, h === "plain" || !I) return;
    const z = window.innerHeight, H = y - z / 2, U = An(s, H, H + z * 2);
    if (U)
      for (let ie = s[U[0]].from; ie < s[U[1]].to; ie++) {
        const ue = Zn.get(l.get(ie));
        if (!ue || ue.asked || (ue.asked = !0, !ue.frames.length)) continue;
        const ye = l.get(ie).classList.contains("backed");
        he(ue, _e === 0 && !ue.kept && !ye && Ve.has(ie));
      }
  }
  let qe = 0, Ze = 0, _e = 0;
  function ze(y) {
    _e < ai ? Se(y) : (clearTimeout(se), se = setTimeout(() => {
      _e = 0, Se();
    }, no));
  }
  function Q(y, z, H, U, ie, ue) {
    let ye = l.get(y);
    const st = a[y];
    if (!ye) {
      const gt = Ao(h, st);
      ye = ke(gt.length > 0), ye.dataset.index = String(y);
      const Ot = Zn.get(ye).img;
      G(ye, st, gt, U, ie), Ot.fetchPriority = ue ? "high" : "low", ye.classList.remove("loaded", "missing"), Ot.src = "/t/" + st.s + ".webp";
      const vn = d?.has(st.s) ?? !1;
      ye.classList.toggle("backed", vn), vn || u.push(y), r.fill && r.fill(ye, st), ye.isConnected || e.appendChild(ye), l.set(y, ye);
    }
    ye.style.width = U + "px", ye.style.height = ie + "px", ye.style.transform = "translate(" + z + "px," + H + "px)";
  }
  function Ce(y) {
    return y.tint === void 0 && (y.tint = y.th ? r.average(y.th) : null), y.tint;
  }
  function Xe(y, z) {
    z.th && (z.url === void 0 && (z.url = r.thumbHash(z.th)), z.url && (Zn.get(y).photo.style.backgroundImage = "url(" + z.url + ")"));
  }
  function nt() {
    P = 0;
    const y = performance.now() + Jg, z = [];
    for (const U of u) {
      const ie = l.get(U);
      ie && !ie.classList.contains("loaded") && z.push(U);
    }
    z.sort((U, ie) => Number(Ve.has(ie)) - Number(Ve.has(U)));
    let H = 0;
    for (; H < z.length && performance.now() < y; ) {
      const U = z[H++];
      Xe(l.get(U), a[U]);
    }
    u.length = 0;
    for (const U of z.slice(H)) u.push(U);
    u.length && (P = requestAnimationFrame(nt));
  }
  const He = /* @__PURE__ */ new Map(), Ie = [];
  let Ue = "";
  function tt(y, z) {
    const H = o.length ? An(o, y - z, y + z * 2) : null, U = H ? H.join() : "";
    if (U !== Ue) {
      Ue = U;
      for (const [ie, ue] of He)
        H && ie >= H[0] && ie <= H[1] || (He.delete(ie), ue.remove(), Ie.push(ue));
      for (let ie = H?.[0] ?? 0; H && ie <= H[1]; ie++) {
        if (He.has(ie)) continue;
        const ue = o[ie], ye = Ie.pop() ?? r.makeHead();
        ye.dataset.head = String(ie), be(ye, ue), e.appendChild(ye), He.set(ie, ye);
      }
    }
  }
  function be(y, z) {
    y.style.width = z.w + "px", y.style.height = z.height + "px", y.style.transform = "translate(" + z.x + "px," + z.top + "px)", r.fillHead(y, z, Ye(z.at));
  }
  function Le() {
    for (const y of He.values())
      y.remove(), Ie.push(y);
    He.clear(), o.length = 0, Ue = "";
  }
  function Ye(y) {
    const z = tr(a, y, g);
    let H = y + 1;
    for (; H < a.length && tr(a, H, g) === z; ) H++;
    return a.slice(y, H);
  }
  let Ge = 0;
  const Ve = /* @__PURE__ */ new Set();
  let We = 0, at = 0;
  function mt(y, z, H) {
    cancelAnimationFrame(We), We = 0;
    const U = H || !d ? 1 / 0 : performance.now() + Vg, ie = s[y[0]].from, ue = s[y[1]].to, ye = [];
    for (const ct of l.keys()) (ct < ie || ct >= ue) && ye.push(ct);
    const st = [];
    for (let ct = y[0]; ct <= y[1]; ct++) st.push(ct);
    const gt = window.innerHeight, Ot = (ct) => ct.top < z + gt && ct.top + ct.height > z, vn = (ct) => Ot(ct) ? 0 : ct.top < z === W ? 1 : 2;
    st.sort((ct, Qt) => vn(s[ct]) - vn(s[Qt]) || (W ? Qt - ct : ct - Qt)), Ve.clear();
    for (const ct of st) {
      if (!Ot(s[ct])) break;
      for (let Qt = s[ct].from; Qt < s[ct].to; Qt++) Ve.add(Qt);
    }
    let or = !1, Wr = 0;
    const dn = !wt(z, gt);
    for (const ct of st) {
      const Qt = s[ct];
      if (!(l.has(Qt.from) && l.has(Qt.to - 1))) {
        if (!(dn && Ot(Qt)) && U < 1 / 0 && (or = Wr++ >= Xg || performance.now() > U))
          break;
        for (let zr = Qt.from; zr < Qt.to && ye.length; zr++) {
          const Gr = ye.pop();
          pe(Gr, l.get(Gr), !0);
        }
        vt(Qt, Ot(Qt));
      }
    }
    for (const ct of i) ct.remove();
    for (c.push(...i.splice(0)); ye.length && !(or ||= performance.now() > U); ) {
      const ct = ye.pop();
      pe(ct, l.get(ct));
    }
    or && (We = requestAnimationFrame(() => lt())), u.length && !P && (P = requestAnimationFrame(nt));
  }
  function vt(y, z) {
    for (const H of Ar(y, a, L, h))
      Q(H.index, H.x, y.top + H.dy, H.w, y.height - H.dy, z);
  }
  function lt(y = !1) {
    if (!I || te) return;
    const z = window.innerHeight, H = window.scrollY, U = H - e.offsetTop, ie = performance.now();
    if (H !== qe) {
      W = H > 0 && H < qe;
      const Ot = Math.max(1, ie - Ze);
      _e += (Math.abs(H - qe) / Ot - _e) * (1 - Math.exp(-Ot / $g)), qe = j = H, Ze = ie;
    } else ie - Ze >= no && (_e = 0);
    d?.paint({
      rows: s,
      items: a,
      width: L,
      look: h,
      top: U,
      upward: W,
      vh: z,
      whole: p,
      between: (Ot, vn) => An(s, Ot, vn)
    }), tt(U, z);
    const ue = wt(U, z), ye = ue ? ti : W ? to : ni, st = ue ? ti : W ? ni : to, gt = An(s, U - z * ye, U + z * (1 + st));
    if (gt) {
      if (H !== Ge && (Ge = H, X = W ? Math.max(0, s[gt[0]].from - Gg) : s[gt[0]].from), clearTimeout(at), !y && _e >= ai && ue) {
        clearTimeout(se), at = setTimeout(lt, no);
        return;
      }
      mt(gt, U, y), ze(U);
    }
  }
  function wt(y, z) {
    const H = d && An(s, y, y + z);
    if (!H) return !1;
    const U = s[H[0]].from, ie = s[H[1]].to;
    let ue = 0;
    for (let ye = U; ye < ie; ye++) d.has(a[ye].s) || ue++;
    return ue <= (ie - U) * 0.1;
  }
  function At(y = ee()) {
    return L <= 0 || !I ? !1 : p - (y + window.innerHeight) < $l;
  }
  function D() {
    return r.readAhead && I && L > 0 && !E && a.length < Wg;
  }
  function Y() {
    D() ? Oe(!0) : d ? d.load() : ge();
  }
  function ge() {
    for (let y = 0; y < ei; y++) je();
  }
  let Re = Promise.resolve();
  function Oe(y = !1) {
    return A || E || (A = !0, Re = le(y)), Re;
  }
  function K(y) {
    typeof y.stacks == "number" ? (k = y.stacks, R = typeof y.total == "number" ? y.total : null, T = y.stacked ?? null) : typeof y.total == "number" && (k = y.total);
  }
  async function le(y) {
    const z = O;
    let H = !1;
    F({ loading: !y, count: a.length, exhausted: E, total: k, tiles: R, stacked: T });
    try {
      do {
        const U = await r.fetchPage(x);
        if (z !== O) return;
        for (const ie of U.photos) a.push(ie);
        x = U.next, E = x === null, K(U), me(E), d?.spoil(), lt(), d?.load(), F({ loading: !y, count: a.length, exhausted: E, total: k, tiles: R, stacked: T });
      } while (!E && At());
    } catch (U) {
      H = !0, z === O && F({ error: String(U) });
    } finally {
      z === O && (A = !1, F({ loading: !1, count: a.length, exhausted: E, total: k, tiles: R, stacked: T }), H || Y());
    }
  }
  const ve = /* @__PURE__ */ new Set();
  let Ne = 0, X = 0;
  function we(y) {
    for (let z = 0; z < a.length; z++) {
      X >= a.length && (X = 0);
      const H = y(a[X]);
      if (H) return H;
      X++;
    }
    return null;
  }
  const Me = () => we(({ s: y }) => ve.has(y) || d?.has(y) ? null : y);
  function Te(y) {
    const z = /* @__PURE__ */ new Set(), H = ({ s: ue }) => !z.has(ue) && !d.asked(ue), U = (ue) => H(ue) ? ue.s : null, ie = (ue) => Ao(h, ue).find(H)?.s;
    for (const ue of [U, ie])
      for (let ye; z.size < y && (ye = we(ue)); ) z.add(ye);
    return [...z];
  }
  async function je() {
    if (!r.readAhead || Ne >= ei) return;
    Ne++;
    let y = 0;
    for (let z; I && !A && y < 3 && (z = Me()) !== null; ) {
      ve.add(z);
      try {
        await (await fetch("/t/" + z + ".webp", { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, ve.delete(z), await new Promise((H) => setTimeout(H, 1e3));
      }
    }
    Ne--;
  }
  let De = 0;
  function rt() {
    I && (j = window.scrollY, !De && (De = requestAnimationFrame(() => {
      De = 0;
      const y = ee();
      lt(), _t && Jt(), At(y) && Oe();
    })));
  }
  let $e = null;
  function Qe(y) {
    oe(), Ke = null;
    const z = An(s, ee(), ee() + window.innerHeight), H = [];
    if (z)
      for (const ye of s.slice(z[0], z[1] + 1))
        for (let st = ye.from; st < ye.to; st++)
          H.push({ id: a[st].id, at: st, offset: ye.top - ee() });
    for (const [ye, st] of Array.from(l)) pe(ye, st);
    s.length = 0, Le(), u.length = 0, v = 0, p = 0, d?.spoil();
    const U = H.find((ye) => ye.offset >= e.offsetTop) ?? H[0];
    let ie = $e && $e.y === window.scrollY ? $e.anchor : U;
    if (y) {
      y();
      const ye = new Map(a.flatMap((gt, Ot) => (gt.m ?? [gt]).map((vn) => [vn.id, Ot]))), st = H.filter((gt) => ye.has(gt.id)).map((gt) => ({ ...gt, at: ye.get(gt.id), by: Math.abs(ye.get(gt.id) - gt.at) }));
      ie = st.reduce((gt, Ot) => Ot.by < gt.by ? Ot : gt, st[0]);
    }
    me(E);
    const ue = ie && s.find((ye) => ye.to > ie.at);
    ue && window.scrollY > 0 ? (window.scrollTo(0, ue.top + e.offsetTop - ie.offset), $e = { anchor: ie, y: window.scrollY }) : $e = null, lt(!0), r.laid?.(), At() && Oe();
  }
  let te = null, Ke = null;
  const ot = () => I && d !== null && wt(ee(), window.innerHeight);
  function pt(y, z, H = null) {
    const U = H ?? { rows: [], packed: 0 };
    H || (U.packed = To(U.rows, a, 0, L, E, h, g, b, y));
    const ie = U.rows[U.rows.length - 1];
    U.heads ??= U.rows.flatMap((st) => Il(st, a, L, h));
    const ue = U.rows.find((st) => st.to > z.at) ?? ie, ye = Ar(ue, a, L, h).find((st) => st.index === Math.max(0, z.at));
    return Object.assign(U, {
      size: y,
      items: a,
      width: L,
      look: h,
      centre: !ye || ye.w >= L ? L / 2 : L * ye.x / (L - ye.w),
      middle: z.at < 0 ? 0 : ue.top + ue.height / 2,
      whole: ie.top + ie.height + qt
    });
  }
  function Pt() {
    const y = window.scrollY;
    if (!te && Ke?.y === y) return Ke.anchor;
    if (y <= 0) return { at: -1, y: e.offsetTop };
    const z = (e.offsetTop + window.innerHeight) / 2, [H] = An(s, ee() + z, ee() + z), U = (ue) => Math.abs(ue.x + ue.w / 2 - L / 2), { index: ie } = Ar(s[H], a, L, h).reduce((ue, ye) => U(ye) < U(ue) ? ye : ue);
    return { at: ie, y: s[H].top + s[H].height / 2 - ee() };
  }
  function It(y) {
    const z = performance.now();
    if (!te) {
      const H = Pt(), U = e.offsetTop;
      te = {
        a: pt(_, H, { rows: s, heads: o, packed: v }),
        b: null,
        next: null,
        set: 0,
        near: null,
        began: _,
        anchor: H,
        size: _,
        speed: 0,
        y: window.scrollY,
        since: 0,
        jumped: !1,
        then: z,
        head: U,
        foot: document.documentElement.scrollHeight - U - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Xt)
      }, clearTimeout(at), clearTimeout(se), cancelAnimationFrame(We);
    }
    te.jumped = z - te.since > si && Sg(_, y), te.since = z, _ = y;
  }
  function Dt(y) {
    const z = te.size / y.size;
    return {
      scale: z,
      across: y.centre * (1 - z),
      pan: Mg({
        middle: y.middle,
        y: te.anchor.y,
        scale: z,
        whole: y.whole,
        head: te.head,
        foot: E ? te.foot : 1 / 0,
        vh: window.innerHeight
      })
    };
  }
  function Xt() {
    const y = performance.now(), z = window.innerHeight, H = window.scrollY, { size: U, speed: ie } = xg(te, _, Math.min(40, y - te.then));
    if (Object.assign(te, { size: U, speed: ie, then: y }), Math.abs(H - te.y) > z) {
      te.anchor = Pt();
      for (const dn of [te.a, te.b, te.next?.view]) dn && pt(dn.size, te.anchor, dn);
      te.near = null, te.next && (te.next.near = null);
    } else H !== te.y && (te.anchor = { ...te.anchor, y: te.anchor.y - (H - te.y) });
    te.y = H;
    const ue = y - te.since;
    let ye = te.b ? Eg(y - te.set) : 0;
    if (ye === 1 && (Object.assign(te, { a: te.b, b: null, near: null }), ye = 0), te.next)
      te.next.near ? (Object.assign(te, { b: te.next.view, near: te.next.near, next: null, set: y }), Ht()) : te.next.near = Vt([te.a, te.next.view], z);
    else if (!te.b) {
      const dn = ue > si, ct = kg({ size: U, speed: ie, target: _, drawn: te.a.size, still: dn, jumped: te.jumped });
      ct !== null && (te.next = { view: pt(ct, te.anchor), near: null });
    }
    const st = [te.a, te.b ?? te.a], gt = st.map(Dt), Ot = te.near?.spans.some(([dn, ct], Qt) => {
      const { scale: zr, pan: Gr } = gt[Qt];
      return -Gr / zr < dn || (z - Gr) / zr > ct;
    });
    (!te.near || Ot) && (te.near = Vt(st, z), Ht());
    const { near: vn } = te, or = H - te.head;
    e.classList.add("zooming"), d.glide(
      vn,
      gt.map((dn, ct) => ({ ...dn, pan: dn.pan + vn.down[ct] * dn.scale })),
      ye,
      { width: L, top: or, vh: z }
    ), nn(gt, ye, or), !te.b && !te.next && U === _ && te.a.size === _ && ue > t1 ? Pe() : te.frame = requestAnimationFrame(Xt);
  }
  function Vt(y, z) {
    const H = y.map(Dt).map(({ scale: ue, pan: ye }) => {
      const st = z / ue * 0.4;
      return [-ye / ue - st, (z - ye) / ue + st];
    }), U = Tg(y[0], y[1], H[0], H[1]), ie = Lt(y[1], 1, U);
    return y[0] !== y[1] && ie.push(...Lt(y[0], 0, U)), { near: U, items: a, look: h, down: H.map(([ue]) => ue), spans: H, signs: ie };
  }
  function Ht() {
    for (const { el: y } of te.signs) y.remove();
    te.signs = te.near.signs, e.append(...te.signs.map(({ el: y }) => y));
  }
  function Lt(y, z, H) {
    const U = /* @__PURE__ */ new Map();
    for (const ue of H)
      (z ? ue.fade >= 0 : ue.fade < 0) && U.set(ue.index, ue);
    const ie = [];
    for (const ue of y.heads) {
      const ye = U.get(ue.at);
      if (!ye) continue;
      const st = r.makeHead();
      st.classList.add("adrift"), be(st, ue);
      const gt = z ? ye.b : ye.a;
      ie.push({ el: st, box: ye, right: ue.x - gt.x, down: ue.top - gt.top });
    }
    return ie;
  }
  function nn(y, z, H) {
    const U = (ie, { scale: ue, across: ye, pan: st }) => [ie.x * ue + ye, ie.top * ue + st];
    for (const { el: ie, box: ue, right: ye, down: st } of te.signs) {
      const [gt, Ot] = U(ue.a, y[0]), [vn, or] = U(ue.b, y[1]), Wr = gt + (vn - gt) * z + ye, dn = Ot + (or - Ot) * z + st + H;
      ie.style.transform = "translate(" + Wr.toFixed(2) + "px," + dn.toFixed(2) + "px)", ue.fade && (ie.style.opacity = (ue.fade < 0 ? 1 - z : z).toFixed(3));
    }
  }
  function oe() {
    if (te) {
      cancelAnimationFrame(te.frame);
      for (const { el: y } of te.signs) y.remove();
      te = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Pe() {
    const { a: y, anchor: z } = te, H = Math.round(te.head - Dt(y).pan);
    if (oe(), y.rows !== s) {
      for (const [U, ie] of Array.from(l)) pe(U, ie);
      Le(), u.length = 0, s.length = 0;
      for (const U of y.rows) s.push(U);
      for (const U of y.heads) o.push(U);
      v = y.packed, p = y.whole, me(E);
    }
    if ($e = null, !I) {
      j = H;
      return;
    }
    window.scrollY !== H && window.scrollTo(0, H), qe = j = window.scrollY, Ze = performance.now(), _e = 0, Ke = { anchor: z, y: window.scrollY }, lt(), r.laid?.(), At() && Oe();
  }
  function Be() {
    te && (te.a.size !== _ && (te.a = te.b?.size === _ ? te.b : pt(_, te.anchor)), te.size = _, Pe());
  }
  async function dt() {
    const y = ++O;
    A = !0, F({ loading: !0 });
    const z = () => {
      if (!r.readAhead) return a.length;
      const ue = An(s, ee(), ee() + window.innerHeight * (1 + to));
      return ue ? s[ue[1]].to : 0;
    }, H = [];
    let U = null, ie = !1;
    try {
      do {
        const ue = await r.fetchPage(U);
        if (y !== O) return;
        H.push(...ue.photos), U = ue.next, K(ue);
      } while (U !== null && H.length < z());
      A = !1, x = U, E = U === null, Qe(() => {
        a.length = 0;
        for (const ue of H) a.push(ue);
      });
    } catch (ue) {
      ie = !0, y === O && F({ error: String(ue) });
    } finally {
      y === O && (ie && (A = !1), F({ loading: !1, count: a.length, exhausted: E, total: k, tiles: R, stacked: T }), ie || Y());
    }
  }
  function Nt() {
    if (!I) return;
    const y = e.clientWidth;
    y === L || y <= 0 || (L = y, Qe());
  }
  let un = !1, _t = null, Cn = 0, Zt = null, _r = !1;
  function Ur(y, z) {
    const H = e.getBoundingClientRect();
    return { x: y - H.left, y: z - H.top };
  }
  function hn(y) {
    Zt || (Zt = document.createElement("div"), Zt.className = "marquee", e.appendChild(Zt)), Zt.hidden = !1, Zt.style.width = y.right - y.left + "px", Zt.style.height = y.bottom - y.top + "px", Zt.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function Jt() {
    if (!_t) return;
    const { x: y, y: z } = Ur(_t.cx, _t.cy);
    if (!_t.live) {
      if (Math.abs(y - _t.ax) < ri && Math.abs(z - _t.ay) < ri) return;
      _t.live = !0, r.sweepStart(_t.index === null ? null : a[_t.index], _t.index);
    }
    const H = {
      left: Math.min(_t.ax, y),
      right: Math.max(_t.ax, y),
      top: Math.min(_t.ay, z),
      bottom: Math.max(_t.ay, z)
    };
    hn(H), r.sweepMove(Vs(s, a, L, H, h).map((U) => a[U]));
  }
  function jn(y) {
    if (Be(), _r = !1, !un || y.button !== 0 || y.shiftKey) return;
    const { x: z, y: H } = Ur(y.clientX, y.clientY), ie = Vs(s, a, L, { left: z, top: H, right: z, bottom: H }, h);
    _t = {
      ax: z,
      ay: H,
      cx: y.clientX,
      cy: y.clientY,
      index: ie.length ? ie[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ar), window.addEventListener("pointerup", sr), window.addEventListener("pointercancel", sr);
  }
  function ar(y) {
    _t && (_t.cx = y.clientX, _t.cy = y.clientY, !Cn && (Cn = requestAnimationFrame(() => {
      Cn = 0, Jt();
    })));
  }
  function sr(y) {
    if (!_t) return;
    window.removeEventListener("pointermove", ar), window.removeEventListener("pointerup", sr), window.removeEventListener("pointercancel", sr), cancelAnimationFrame(Cn), Cn = 0, _t.cx = y.clientX, _t.cy = y.clientY, Jt();
    const z = _t.live;
    _t = null, Zt && (Zt.hidden = !0), z && (_r = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", jn);
  function ca(y) {
    const z = y.target.closest(".tile");
    if (z || !d) return z;
    const { x: H, y: U } = Ur(y.clientX, y.clientY), [ie] = Vs(s, a, L, { left: H, top: U, right: H, bottom: U }, h);
    return ie === void 0 ? null : (lt(!0), l.get(ie) ?? null);
  }
  function Cr(y) {
    if (_r) {
      _r = !1;
      return;
    }
    const z = y.target.closest(".day");
    if (z) {
      r.head(o[Number(z.dataset.head)], y);
      return;
    }
    const H = ca(y);
    if (!H || !e.contains(H)) return;
    const U = Number(H.dataset.index), ie = a[U];
    ie && r.activate && r.activate(ie, y, H, U);
  }
  e.addEventListener("click", Cr);
  function zn(y) {
    const z = Zn.get(y.target.closest(".tile"));
    for (const H of z?.cards ?? []) H.classList.remove("prompt");
  }
  e.addEventListener("pointerover", zn);
  function xn(y) {
    const z = r.menu && ca(y);
    if (!z) return;
    const H = Number(z.dataset.index);
    a[H] && r.menu(a[H], y, z, H);
  }
  e.addEventListener("contextmenu", xn), window.addEventListener("scroll", rt, { passive: !0 });
  let Fn = 0;
  const La = new ResizeObserver(() => {
    clearTimeout(Fn), Fn = setTimeout(Nt, 100);
  });
  La.observe(e);
  const ua = new IntersectionObserver(
    (y) => {
      I && y.some((z) => z.isIntersecting) && Oe();
    },
    { rootMargin: "0px 0px " + $l + "px 0px" }
  );
  ua.observe(t);
  let es = 3, da = 0;
  function ts() {
    !r.readAhead || es-- <= 0 || (d = Ug(e, {
      next: (y) => I ? Te(y) : [],
      colour: Ce,
      arrived: () => {
        d.freshen() && lt();
      },
      idle: ge,
      lost: () => {
        d = null, oe(), Qe(), Y(), da = setTimeout(() => {
          ts(), Y();
        }, Zg);
      }
    }));
  }
  return L = e.clientWidth, Oe(), ts(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, z = !1) {
      O++, oe(), g = y, b = z, A = !1;
      for (const [H, U] of Array.from(l)) pe(H, U);
      a.length = 0, s.length = 0, Le(), u.length = 0, v = 0, p = 0, $e = Ke = null, x = null, k = null, R = null, T = null, E = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), lt(), Oe();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const z = typeof y == "number" ? y : null;
      z !== k && (k = z, fe(), F({ total: k }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, z] of He) r.fillHead(z, o[y], Ye(o[y].at));
      if (r.fill)
        for (const [y, z] of l) r.fill(z, a[y]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, z = _, H = g, U = b) {
      const ie = y === h && H === g && U === b;
      if (!(ie && z === _)) {
        if (ie && (te || ot())) {
          It(z);
          return;
        }
        h = y, _ = z, g = H, b = U, L = e.clientWidth, Qe(), Y();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== I && (I = y, Be(), clearTimeout(se), y && (window.scrollTo(0, j), Nt(), lt(!0), Z ? this.refresh() : At() ? Oe() : Y()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Z = !I, Z ? Promise.resolve() : (Re = dt(), Re);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: a[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const z = (U) => U.id === y || U.m?.some((ie) => ie.id === y);
      let H = 0;
      for (; ; ) {
        for (; H < a.length; H++) if (z(a[H])) return H;
        if (E) return -1;
        const U = a.length;
        if (await Oe(), a.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      te && (Be(), lt(!0));
      const z = l.get(y);
      z && (z.classList.add("found"), setTimeout(() => z.classList.remove("found"), e1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (Be(); y >= v && !E; ) {
        const ie = v;
        if (await Oe(), v === ie) break;
      }
      const z = s.find((ie) => ie.to > y);
      if (!z) return null;
      const H = Math.max(0, (window.innerHeight - z.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + z.top - H)), lt(!0);
      const U = l.get(y);
      return U ? { item: a[y], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Be,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      un = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const z = O, H = tr(a, y, g);
      let U = y;
      for (; U > 0 && tr(a, U - 1, g) === H; ) U--;
      for (; ; ) {
        const ie = Ye(U), ue = a.length;
        if (E || U + ie.length < ue - Is) return { from: U, day: H, items: ie };
        if (await Oe(), z !== O || a.length === ue) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, z) {
      return a.slice(Math.min(y, z), Math.max(y, z) + 1);
    },
    destroy() {
      O++, I = !1, e.removeEventListener("click", Cr), e.removeEventListener("pointerover", zn), e.removeEventListener("contextmenu", xn), clearTimeout(se), e.removeEventListener("pointerdown", jn), window.removeEventListener("pointermove", ar), window.removeEventListener("pointerup", sr), window.removeEventListener("pointercancel", sr), window.removeEventListener("scroll", rt), La.disconnect(), ua.disconnect(), clearTimeout(Fn), clearTimeout(at), clearTimeout(da), cancelAnimationFrame(We), cancelAnimationFrame(P), oe(), d?.destroy(), cancelAnimationFrame(Cn), Zt?.remove();
    }
  };
}
var s1 = /* @__PURE__ */ C('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function oi(e, t) {
  yt(t, !0);
  let r = de(t, "key", 3, ""), a = de(t, "total", 3, null), s = de(t, "triage", 3, !1), o = de(t, "look", 3, "plain"), l = de(t, "tall", 3, rr), c = de(t, "active", 3, !0), i = de(t, "dated", 3, null), u = de(t, "dates", 3, "above"), d = de(t, "excludedDirs", 19, () => []), v = de(t, "selecting", 3, !1), h = de(t, "selectedKeys", 19, () => []), g = de(t, "onActivate", 3, () => {
  }), b = de(t, "onMenu", 3, null), _ = de(t, "onDay", 3, () => {
  }), p = de(t, "onOverride", 3, async () => null), x = de(t, "onExcludeFolder", 3, () => {
  }), k = de(t, "onState", 3, () => {
  }), R = de(t, "onSweepStart", 3, () => {
  }), T = de(t, "onSweepMove", 3, () => {
  }), E = de(t, "onSweepEnd", 3, () => {
  }), A = /* @__PURE__ */ $(null), L = /* @__PURE__ */ $(null), O = /* @__PURE__ */ $(null), P = null, F = "";
  const I = /* @__PURE__ */ B(() => new Set(h())), j = { null: "exclude", exclude: "include", include: "clear" };
  function W(K) {
    const le = K.toLowerCase().startsWith(Aa.toLowerCase()) ? K.slice(Aa.length + 1) : K;
    return le.length > 64 ? "…" + le.slice(-64) : le;
  }
  function Z(K) {
    const le = document.createElement("div");
    le.className = "tile-path", K.appendChild(le);
    const ve = document.createElement("button");
    ve.className = "chip", ve.type = "button", K.appendChild(ve);
    const Ne = document.createElement("button");
    Ne.className = "dirchip", Ne.type = "button", Ne.textContent = "Exclude folder", K.appendChild(Ne);
  }
  function me(K, le) {
    const ve = K.querySelector(".tile-path");
    ve && (ve.textContent = le.p ? W(le.p) : "");
    const Ne = K.querySelector(".dirchip");
    if (Ne) {
      const we = pc(le.p ?? ""), Me = we !== "" && Vo(d(), we);
      Ne.hidden = we === "", Ne.disabled = Me, Ne.dataset.state = Me ? "exclude" : "none", Ne.title = Me ? `Already excluded: ${we}` : `Exclude everything in ${we}, subfolders too`;
    }
    const X = K.querySelector(".chip");
    X && (X.dataset.state = le.o || "none", X.textContent = le.o === "exclude" ? "Excluded" : le.o === "include" ? "Kept" : "Exclude this file", X.title = le.o === "exclude" ? "You excluded this file. Click to keep it" : le.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ne = /* @__PURE__ */ B(() => u() === "off" ? null : i()), fe = /* @__PURE__ */ B(() => u() === "beside"), ee = dg();
  let ke = !0, pe = !1;
  function ce() {
    return ke && n(A).clientWidth > 0 && (ee.update(P.itemsBetween(0, 1 / 0), n(A).clientWidth, o(), pe, n(ne), n(fe), l()), ke = !1), ee;
  }
  const Ee = (K) => c() ? ce().dayAt(K) : void 0;
  let G = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function he() {
    ke = !0, n(ne) && requestIdleCallback(() => {
      n(A) && n(ne) && w(G, ce() && pe ? ee.months() : []);
    });
  }
  let Ae = null;
  function se(K) {
    const le = K.target.closest(".tile");
    if (!le || K.ctrlKey || K.altKey || K.metaKey) return;
    const ve = Number(le.dataset.index);
    if (K.key === "Tab" && K.shiftKey) {
      n(O).tabIndex = -1, setTimeout(() => n(O).tabIndex = 0);
      return;
    }
    if (K.key === "Enter" || K.key === " " && v()) {
      K.preventDefault(), K.repeat || g()(P.at(ve).item, le, ve, K.shiftKey);
      return;
    }
    const Ne = ce().step(ve, K.key, window.innerHeight - n(A).offsetTop, Ae);
    Ne && (K.preventDefault(), Ae = Ne.goal, Ne.at !== ve && Se(Ne.at));
  }
  async function Se(K) {
    qe(K), P.at(K).tile || await P.walkTo(K), P.focus(K);
  }
  function qe(K) {
    const { top: le, height: ve, lead: Ne } = ee.rowOf(K), X = le - Ne, we = ve + Ne, Me = v() ? 78 : 14, Te = X + we + n(A).offsetTop + Me - window.innerHeight;
    window.scrollY > X ? window.scrollTo(0, X) : window.scrollY < Te && window.scrollTo(0, Te);
  }
  function Ze() {
    P.finishZoom();
    const K = ce().firstBelow(window.scrollY);
    K >= 0 && Se(K);
  }
  function _e(K) {
    const le = K.target.closest(".tile"), ve = le && P.at(Number(le.dataset.index)).item;
    if (!ve) return;
    const Ne = ve.d ? Fr(ve.d) : "No date";
    le.setAttribute("role", "button"), le.setAttribute("aria-label", ve.n > 1 ? `${Ne}, stack of ${ve.n}` : Ne);
  }
  function ze() {
    n(O).tabIndex = 0, n(O).addEventListener("focus", Ze), n(A).addEventListener("keydown", se), n(A).addEventListener("pointerdown", () => Ae = null), n(A).addEventListener("focusin", _e);
  }
  function Q(K) {
    const le = document.createElement("span");
    le.className = "tick", K.appendChild(le);
  }
  function Ce(K, le) {
    K.dataset.selected = n(I).has(Ts(le)) ? "on" : "off";
  }
  function Xe() {
    const K = document.createElement("div");
    K.className = "day", K.setAttribute("role", "heading"), K.setAttribute("aria-level", "2");
    const le = document.createElement("button");
    le.type = "button", le.className = "day-name", le.tabIndex = -1;
    const ve = document.createElement("button");
    return ve.type = "button", ve.className = "day-all", ve.tabIndex = -1, K.append(le, ve), K;
  }
  function nt(K, le, ve, Ne) {
    const X = Kd(le, ve);
    K.replaceChildren(...["date", "weekday", "month", "year"].map((we) => {
      const Me = document.createElement("span");
      return Me.className = we, Me.textContent = X[we], Me;
    })), K.classList.toggle("first", ve), K.classList.toggle("leads", Ne);
  }
  function He(K, { day: le, month: ve, w: Ne, beside: X, leads: we }, Me) {
    K.classList.toggle("beside", X === !0);
    const [Te, je] = K.children;
    X ? nt(Te, le, ve, we) : Te.replaceChildren(...Ud(le, ve, Ne).flatMap(([Qe, te], Ke) => {
      const ot = document.createElement("strong");
      return ot.textContent = Qe, [Ke ? " · " : "", ot, te && " " + te];
    }));
    const De = le ? Fr(le) : "No date";
    Te.title = v() || !le ? "" : `See only ${De}`;
    const rt = v() ? Me.filter((Qe) => n(I).has(Ts(Qe))).length : 0, $e = rt ? rt === Me.length ? "all" : "some" : "none";
    je.dataset.state = $e, je.title = $e === "all" ? "Deselect the whole day" : "Select the whole day", je.setAttribute("aria-label", `Select the whole day, ${De}`), je.setAttribute("aria-pressed", $e === "some" ? "mixed" : String($e === "all"));
  }
  Pn(() => (P = a1(n(A), n(L), {
    fetchPage: (K) => t.fetchPage(K),
    thumbHash: cc,
    average: Nf,
    readAhead: !s(),
    extend: s() ? Z : Q,
    fill: s() ? me : Ce,
    look: Gt(() => o()),
    tall: Gt(() => l()),
    order: Gt(() => n(ne)),
    beside: Gt(() => n(fe)),
    makeHead: Xe,
    fillHead: He,
    head: ({ day: K, at: le }, ve) => {
      ve.target.closest(".day-all, .day-name") && _()(K, le);
    },
    laid: he,
    menu: b() ? (K, le, ve, Ne) => {
      le.preventDefault(), b()(K, ve, Ne, le.clientX, le.clientY);
    } : null,
    onState: (K) => {
      pe = K.exhausted ?? pe, he(), k()(K);
    },
    sweepStart: (K, le) => R()(K, le),
    sweepMove: (K) => T()(K),
    sweepEnd: () => E()(),
    activate: async (K, le, ve, Ne) => {
      if (le.target.closest(".dirchip")) {
        x()(K);
        return;
      }
      if (!le.target.closest(".chip")) {
        g()(K, ve, Ne, le.shiftKey);
        return;
      }
      const X = j[K.o ?? "null"];
      K.o = await p()(K, X), me(ve, K);
    }
  }), F = r(), P.setSweeping(v()), P.setActive(c()), s() || ze(), () => P?.destroy())), Tt(() => {
    P?.setSweeping(v());
  }), Tt(() => {
    const K = r(), le = a(), ve = c(), Ne = o(), X = l(), we = n(ne), Me = n(fe);
    P && (P.setActive(ve), ve && (ke = !0, K !== F ? (F = K, w(G, []), P.setLook(Ne, X), P.reset(we, Me)) : P.setLook(Ne, X, we, Me), le !== null && P.setTotal(le)));
  });
  function Ie() {
    P?.finishZoom();
  }
  function Ue(K) {
    return P?.walkTo(K);
  }
  function tt() {
    return P?.refresh();
  }
  function be(K) {
    return P?.at(K);
  }
  function Le(K) {
    P?.focus(K);
  }
  async function Ye(K) {
    return await P?.indexOf(K) ?? -1;
  }
  function Ge(K) {
    P?.flash(K);
  }
  function Ve(K, le) {
    return P?.itemsBetween(K, le) ?? [];
  }
  async function We(K) {
    return await P?.dayAround(K) ?? { from: K, day: null, items: [] };
  }
  let at = "";
  Tt(() => {
    const K = d().join(`
`);
    !P || K === at || (at = K, P.refill());
  });
  let mt = null, vt = !1;
  Tt(() => {
    const K = h(), le = v();
    !P || K === mt && le === vt || (mt = K, vt = le, P.refill());
  });
  var lt = {
    finishZoom: Ie,
    walkTo: Ue,
    refresh: tt,
    tileAt: be,
    focusTile: Le,
    indexOf: Ye,
    flash: Ge,
    itemsBetween: Ve,
    dayAround: We
  }, wt = s1();
  zt("resize", fn, () => ke = !0);
  var At = Je(wt);
  {
    var D = (K) => {
      {
        let le = /* @__PURE__ */ B(() => !c());
        mg(K, {
          dayAt: Ee,
          get months() {
            return n(G);
          },
          get hidden() {
            return n(le);
          }
        });
      }
    };
    J(At, (K) => {
      n(ne) && K(D);
    });
  }
  var Y = m(At, 2);
  wn(Y, (K) => w(O, K), () => n(O));
  var ge = m(Y, 2);
  let Re;
  var Oe = f(ge);
  return wn(Oe, (K) => w(L, K), () => n(L)), wn(ge, (K) => w(A, K), () => n(A)), q(() => {
    ae(Y, "hidden", !c()), Re = Fe(ge, 1, "canvas", null, Re, { selecting: v(), framed: o() === "framed" }), ae(ge, "hidden", !c());
  }), S(e, wt), xt(lt);
}
var o1 = /* @__PURE__ */ C('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), l1 = /* @__PURE__ */ C('<th class="num svelte-1v3p82v"> </th>'), i1 = /* @__PURE__ */ yn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), c1 = /* @__PURE__ */ C('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), u1 = /* @__PURE__ */ yn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), d1 = /* @__PURE__ */ C('<button type="button" class="pick svelte-1v3p82v"> </button>'), f1 = /* @__PURE__ */ C('<td class="num svelte-1v3p82v"> </td>'), h1 = /* @__PURE__ */ C('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), v1 = /* @__PURE__ */ C('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function p1(e, t) {
  yt(t, !0);
  let r = de(t, "rows", 19, () => []), a = de(t, "rules", 19, () => []), s = de(t, "root", 3, null), o = de(t, "picked", 3, null), l = de(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function i(b) {
    const _ = t.screen.id === 0 && a().find((p) => p.predicate === b.key)?.term;
    return _ ? Ss(_) : t.screen.label ? t.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ B(() => new Map(r().map((b) => [
    b.key,
    t.screen.rule === !1 ? null : gc(a(), t.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = On(), h = Je(v);
  {
    var g = (b) => {
      var _ = v1(), p = f(_), x = f(p), k = f(x);
      {
        var R = (P) => {
          var F = o1();
          S(P, F);
        };
        J(k, (P) => {
          n(c) && P(R);
        });
      }
      var T = m(k), E = f(T), A = m(T, 3);
      {
        var L = (P) => {
          var F = l1(), I = f(F);
          q(() => N(I, t.screen.heading[1])), S(P, F);
        };
        J(A, (P) => {
          t.screen.heading[1] && P(L);
        });
      }
      var O = m(p);
      it(O, 21, r, Yn, (P, F, I) => {
        const j = /* @__PURE__ */ B(() => n(u).get(n(F).key));
        var W = h1();
        let Z;
        var me = f(W);
        {
          var ne = (_e) => {
            const ze = /* @__PURE__ */ B(() => l().has(n(F).key));
            var Q = c1(), Ce = f(Q);
            let Xe;
            var nt = f(Ce);
            {
              var He = (Ie) => {
                var Ue = i1();
                S(Ie, Ue);
              };
              J(nt, (Ie) => {
                n(ze) && Ie(He);
              });
            }
            q(
              (Ie) => {
                Xe = Fe(Ce, 1, "check svelte-1v3p82v", null, Xe, { on: n(ze) }), ae(Ce, "aria-checked", n(ze)), ae(Ce, "aria-label", `Tick ${Ie ?? ""}`);
              },
              [() => i(n(F))]
            ), V("click", Ce, (Ie) => {
              Ie.stopPropagation(), t.oncheck(n(F), I, Ie.shiftKey);
            }), S(_e, Q);
          };
          J(me, (_e) => {
            n(c) && _e(ne);
          });
        }
        var fe = m(me), ee = f(fe), ke = f(ee);
        {
          var pe = (_e) => {
            var ze = u1(), Q = f(ze);
            q(() => {
              ae(ze, "aria-label", d[n(j)]), ae(Q, "d", n(j) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), S(_e, ze);
          };
          J(ke, (_e) => {
            n(j) && _e(pe);
          });
        }
        var ce = m(ee, 2);
        {
          var Ee = (_e) => {
            var ze = d1(), Q = f(ze);
            q(
              (Ce) => {
                ae(ze, "aria-pressed", o() === n(F).key), N(Q, Ce);
              },
              [() => i(n(F))]
            ), S(_e, ze);
          }, G = (_e) => {
            var ze = an();
            q((Q) => N(ze, Q), [() => i(n(F))]), S(_e, ze);
          };
          J(ce, (_e) => {
            t.screen.sheet !== !1 ? _e(Ee) : _e(G, -1);
          });
        }
        var he = m(fe), Ae = f(he), se = m(he), Se = f(se), qe = m(se);
        {
          var Ze = (_e) => {
            var ze = f1(), Q = f(ze);
            q(() => N(Q, n(F).detail ?? "")), S(_e, ze);
          };
          J(qe, (_e) => {
            t.screen.heading[1] && _e(Ze);
          });
        }
        q(
          (_e, ze) => {
            Z = Fe(W, 1, "svelte-1v3p82v", null, Z, {
              picked: o() === n(F).key,
              clickable: t.screen.sheet !== !1
            }), Fe(ee, 1, `mark ${n(j) ?? "" ?? ""}`, "svelte-1v3p82v"), ae(ee, "title", d[n(j)] ?? ""), N(Ae, _e), N(Se, ze);
          },
          [() => ht(n(F).paths), () => Nn(n(F).bytes)]
        ), V("click", W, () => t.onpick(n(F))), S(P, W);
      }), q(() => N(E, t.screen.heading[0] ?? "")), S(b, _);
    };
    J(h, (b) => {
      r().length && b(g);
    });
  }
  S(e, v), xt();
}
Rt(["click"]);
var g1 = /* @__PURE__ */ yn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), m1 = /* @__PURE__ */ C('<button class="menu svelte-1q6vvua"> </button>'), b1 = /* @__PURE__ */ C('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), _1 = /* @__PURE__ */ C('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function li(e, t) {
  yt(t, !0);
  let r = de(t, "error", 3, !1), a = de(t, "action", 3, null), s = de(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function c() {
    clearTimeout(l);
  }
  function i() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  Pn(() => (i(), c));
  var u = _1();
  let d;
  var v = f(u);
  {
    var h = (R) => {
      var T = g1();
      S(R, T);
    };
    J(v, (R) => {
      r() && R(h);
    });
  }
  var g = m(v, 2), b = f(g), _ = m(g, 2);
  {
    var p = (R) => {
      var T = m1(), E = f(T);
      q(() => N(E, a().label)), V("click", T, () => {
        a().run(), s()();
      }), S(R, T);
    };
    J(_, (R) => {
      a() && R(p);
    });
  }
  var x = m(_, 2);
  {
    var k = (R) => {
      var T = b1();
      V("click", T, () => s()()), S(R, T);
    };
    J(x, (R) => {
      r() && R(k);
    });
  }
  sn(u, (R) => ln?.(R)), q(() => {
    d = Fe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), N(b, t.text);
  }), zt("pointerenter", u, c), zt("pointerleave", u, i), V("focusin", u, c), V("focusout", u, i), Yr(1, u, () => ks, () => ({ duration: 180 })), Yr(2, u, () => ks, () => ({ duration: 120 })), S(e, u), xt();
}
Rt(["focusin", "focusout", "click"]);
var w1 = /* @__PURE__ */ yn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), y1 = /* @__PURE__ */ C('<button class="twisty svelte-pucy57"><!></button>'), x1 = /* @__PURE__ */ C('<span class="twisty svelte-pucy57"></span>'), k1 = /* @__PURE__ */ C('<span class="name root svelte-pucy57"> </span>'), S1 = /* @__PURE__ */ C('<button class="name svelte-pucy57"> </button>'), E1 = /* @__PURE__ */ C('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), M1 = /* @__PURE__ */ C('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), T1 = /* @__PURE__ */ C('<div class="note svelte-pucy57"> </div>'), A1 = /* @__PURE__ */ C('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), R1 = /* @__PURE__ */ C('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), P1 = /* @__PURE__ */ C('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function C1(e, t) {
  yt(t, !0);
  let r = de(t, "version", 3, 0), a = de(t, "excludedDirs", 19, () => []), s = de(t, "picked", 3, null), o = de(t, "busy", 3, !1), l = /* @__PURE__ */ $(Mt(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ $(Mt(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ $(Mt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Mt(/* @__PURE__ */ new Set()));
  async function d(x) {
    w(i, new Set(n(i)).add(x), !0);
    const k = await t.onload(x), R = new Map(n(l)), T = new Set(n(u));
    k ? (R.set(x, k), T.delete(x)) : T.add(x), w(l, R, !0), w(u, T, !0), w(i, new Set([...n(i)].filter((E) => E !== x)), !0);
  }
  function v(x) {
    if (n(c).has(x)) {
      w(c, new Set([...n(c)].filter((k) => k !== x)), !0);
      return;
    }
    w(c, new Set(n(c)).add(x), !0), n(l).has(x) || d(x);
  }
  let h = -1;
  Tt(() => {
    const x = r();
    if (x !== h) {
      h = x, n(c).has(t.root) || w(c, new Set(n(c)).add(t.root), !0);
      for (const k of n(c)) d(k);
    }
  });
  const g = /* @__PURE__ */ B(() => {
    const x = [], k = (A, L, O, P, F, I) => {
      const j = n(l).get(A), W = n(c).has(A);
      if (x.push({
        key: A,
        name: L,
        depth: O,
        paths: P,
        bytes: F,
        deeper: I,
        expanded: W,
        here: j?.here ?? null,
        truncated: !!j?.truncated,
        loading: n(i).has(A),
        failed: n(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Vo(a(), A)
      }), !(!W || !j))
        for (const Z of j.children)
          k(Z.path, Z.name, O + 1, Z.paths, Z.bytes, Z.deeper);
    }, R = n(l).get(t.root), T = R ? R.children.reduce((A, L) => A + L.paths, 0) + R.here.paths : 0, E = R ? R.children.reduce((A, L) => A + L.bytes, 0) + R.here.bytes : 0;
    return k(t.root, t.root, 0, T, E, !0), x;
  }), b = 8;
  var _ = P1(), p = m(f(_), 2);
  it(p, 17, () => n(g), (x) => x.key, (x, k) => {
    var R = R1(), T = Je(R);
    let E;
    var A = f(T);
    let L;
    var O = m(A, 2);
    {
      var P = (se) => {
        var Se = y1(), qe = f(Se);
        {
          var Ze = (ze) => {
            var Q = an("…");
            S(ze, Q);
          }, _e = (ze) => {
            var Q = w1(), Ce = f(Q);
            q(() => ae(Ce, "d", n(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), S(ze, Q);
          };
          J(qe, (ze) => {
            n(k).loading ? ze(Ze) : ze(_e, -1);
          });
        }
        q(() => {
          ae(Se, "aria-expanded", n(k).expanded), ae(Se, "aria-label", `${n(k).expanded ? "Close" : "Open"} ${n(k).name ?? ""}`), ae(Se, "title", n(k).expanded ? "Close" : "Open");
        }), V("click", Se, () => v(n(k).key)), S(se, Se);
      }, F = (se) => {
        var Se = x1();
        S(se, Se);
      };
      J(O, (se) => {
        n(k).deeper ? se(P) : se(F, -1);
      });
    }
    var I = m(O, 2);
    {
      var j = (se) => {
        var Se = k1(), qe = f(Se);
        q(() => N(qe, n(k).key)), S(se, Se);
      }, W = (se) => {
        var Se = S1(), qe = f(Se);
        q(() => {
          ae(Se, "title", `Show the kept files in ${n(k).key ?? ""}`), N(qe, n(k).name);
        }), V("click", Se, () => t.onpick(n(k))), S(se, Se);
      };
      J(I, (se) => {
        n(k).depth === 0 ? se(j) : se(W, -1);
      });
    }
    var Z = m(I, 2), me = f(Z), ne = m(Z, 2), fe = f(ne), ee = m(ne, 2), ke = f(ee);
    {
      var pe = (se) => {
        var Se = E1();
        q(() => {
          Se.disabled = o() || n(k).excluded, ae(Se, "aria-label", `Exclude ${n(k).name ?? ""}`), ae(Se, "title", n(k).excluded ? "Already excluded" : `Exclude everything in ${n(k).key}, subfolders included. Saved at once.`);
        }), V("click", Se, () => t.onexclude(n(k))), S(se, Se);
      };
      J(ke, (se) => {
        n(k).depth > 0 && se(pe);
      });
    }
    var ce = m(T, 2);
    {
      var Ee = (se) => {
        var Se = M1();
        let qe;
        q((Ze) => qe = Et(Se, "", qe, Ze), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, b) * 11 + 24}px`
          })
        ]), S(se, Se);
      }, G = (se) => {
        var Se = T1();
        let qe;
        var Ze = f(Se);
        q(
          (_e, ze, Q) => {
            qe = Et(Se, "", qe, _e), N(Ze, `${ze ?? ""} files directly inside · ${Q ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(k).depth, b) * 11 + 24}px`
            }),
            () => ht(n(k).here.paths),
            () => Nn(n(k).here.bytes)
          ]
        ), S(se, Se);
      };
      J(ce, (se) => {
        n(k).expanded && n(k).failed ? se(Ee) : n(k).expanded && n(k).here && n(k).here.paths > 0 && se(G, 1);
      });
    }
    var he = m(ce, 2);
    {
      var Ae = (se) => {
        var Se = A1();
        let qe;
        q((Ze) => qe = Et(Se, "", qe, Ze), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, b) * 11 + 24}px`
          })
        ]), S(se, Se);
      };
      J(he, (se) => {
        n(k).truncated && se(Ae);
      });
    }
    q(
      (se, Se, qe) => {
        E = Fe(T, 1, "row svelte-pucy57", null, E, {
          picked: s() === n(k).key,
          gone: n(k).excluded
        }), L = Et(A, "", L, se), N(me, Se), N(fe, qe);
      },
      [
        () => ({ width: `${Math.min(n(k).depth, b) * 11}px` }),
        () => ht(n(k).paths),
        () => Nn(n(k).bytes)
      ]
    ), S(x, R);
  }), S(e, _), xt();
}
Rt(["click"]);
var z1 = /* @__PURE__ */ C('<button title="Back to its default">↺</button>'), L1 = /* @__PURE__ */ C('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), O1 = /* @__PURE__ */ C('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), I1 = /* @__PURE__ */ C('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), N1 = /* @__PURE__ */ C('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), j1 = /* @__PURE__ */ C('<li><code class="svelte-1hh0fwb"> </code> </li>'), F1 = /* @__PURE__ */ C(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
        setting back. The default is the studio's own for everything upstream has a control for,
        and this build's for the nine it has not — the saturation, the count pane's height, the
        three placement numbers, and then the control fill, the control text and that pane's own
        ground and ink. The two buttons at the bottom move the whole material at once.</p> <!> <p class="note svelte-1hh0fwb"> </p> <button class="ghost flip svelte-1hh0fwb"> </button> <!> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Blur edge</h2> <p class="note svelte-1hh0fwb">Upstream chooses per pixel between a sharp and a pre-blurred copy of the backdrop.
          One backdrop filter cannot vary across a pane, so what this switches is the same
          question about the same two images: on, the rim lenses the blurred backdrop; off, it
          lenses the sharp one and the blur that follows softens the result.</p> <div><label class="check svelte-1hh0fwb"><input type="checkbox"/> <span class="name svelte-1hh0fwb">Blur at the edge</span></label> <!></div></section> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Not here</h2> <p class="note svelte-1hh0fwb">Controls its editor has that a header has nowhere to put.</p> <ul class="absent svelte-1hh0fwb"></ul></section> <section class="export svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Export</h2> <p class="note svelte-1hh0fwb">Paste this back into the conversation to have it become the shipped material. Studio
          defaults puts the nine settings upstream has no control for — the saturation, the count
          pane's height, the three placement numbers, the control fill, the control text and the
          count's own two colours — back to what ships, there being nothing else for them to go
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), D1 = /* @__PURE__ */ C('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function B1(e, t) {
  yt(t, !0);
  const r = "photos.glass", a = [
    {
      title: "Refraction",
      note: "The displacement map: how wide the bevel is, how hard it bends, and how far red goes past blue. Thickness is capped at a bar-height's worth of band — about 22px on a 56px bar — because a rim as deep as the pane is not a rim, it is a lens, and it smears the text. Past that the slider moves and the pane does not.",
      rows: [
        ["refThickness", "Thickness", 1, 80, 0.01],
        ["refFactor", "IOR", 1, 4, 0.01],
        ["refDispersion", "Dispersion", 0, 50, 0.01]
      ]
    },
    {
      title: "Fresnel",
      note: "The flat rim. Range is the band's width, hardness is how much of it is a soft edge, factor is how bright.",
      rows: [
        ["refFresnelRange", "Range", 0, 100, 0.01],
        ["refFresnelHardness", "Hardness", 0, 100, 0.01],
        ["refFresnelFactor", "Factor", 0, 100, 0.01]
      ]
    },
    {
      title: "Glare",
      note: "The angular rim, read off the surface normal: two opposite lobes, the far one dimmed by Opposite, and a dark notch at each of the two corners between them. Angle turns the pair; at the shipped -45 the notches sit top-right and bottom-left. Convergence is the exponent the lobe is taken to, so low is a rim lit the whole way round and high is two hot corners.",
      rows: [
        ["glareRange", "Range", 0, 100, 0.01],
        ["glareHardness", "Hardness", 0, 100, 0.01],
        ["glareFactor", "Factor", 0, 120, 0.01],
        ["glareConvergence", "Convergence", 0, 100, 0.01],
        ["glareOppositeFactor", "Opposite", 0, 100, 0.01],
        ["glareAngle", "Angle", -180, 180, 0.01]
      ]
    },
    {
      title: "Blur",
      note: "Studio opens on 1, which is a clear pane. Everything under this header is a photograph, so what ships is 18.",
      rows: [["blurRadius", "Radius", 1, 200, 1]]
    },
    {
      title: "Saturation",
      note: "Not upstream's — its shader has no saturation term at all, and this was a literal 200% in the stylesheet with a second 170% on the panels until it was asked what it was for. It multiplies the chroma of whatever photograph is behind the pane, so past a point the header stops being glass over a photograph and becomes a more colourful copy of one. 100 leaves the backdrop its own colour. The panels take this same number — saturation is not a depth. No studio value, so the default is what ships.",
      rows: [["saturation", "Amount", 0, 300, 1]]
    },
    {
      title: "Shadow",
      note: "Y is upstream's sign — negative puts the shadow below the pane. Scroll before judging any of these: the bar and the count carry none of their shadow until a photograph is under them, all of it once one has passed under the whole pane, and the four numbers here only say what the whole of it is.",
      rows: [
        ["shadowExpand", "Expand", 2, 100, 0.01],
        ["shadowFactor", "Factor", 0, 100, 0.01],
        ["shadowX", "Offset X", -20, 20, 0.01],
        ["shadowY", "Offset Y", -20, 20, 0.01]
      ]
    },
    {
      title: "Shape",
      note: "Radius in pixels, clamped by the browser to half the shorter side — on a 56px bar anything past 28 is the same capsule. Roundness is the superellipse exponent: 2 is the ordinary circular corner, 4 is a squircle, 7 is nearly square. CSS takes the logarithm of it rather than the exponent, so the painted corner and the one the map refracts are the same corner.",
      rows: [
        ["shapeRadius", "Radius", 1, 100, 0.1],
        ["shapeRoundness", "Roundness", 2, 7, 0.01]
      ]
    },
    {
      title: "Count height",
      note: "The only size in this material, and it belongs to the count pane alone: the bar is as tall as the pills in it and grows when the chips wrap, but the count holds one number and nothing that has to fit beside it. It ships at the bar's own 56, so the two start level; below that it centres against the bar, above it the whole header grows. The floor is 30 — the height of the sort, Filters and Triage pills themselves, which is as short as a pane holding a line of text can honestly be. No studio value — its shapeHeight sizes a demo blob, so the default is what ships.",
      rows: [["tallyHeight", "Height", 30, 160, 1]]
    },
    {
      title: "Placement",
      note: "Where the bar sits and where the photographs start under it. Top and Sides are the bar's own margins and nothing else's, kept as separate numbers because only the top has a photograph scrolling under it. Sides is one number for both edges because the bar is centred, and at the shipped 650 the margin it opens on the left is where the count pane lives — hung off the bar rather than in the row with it, so what is centred in the window is the bar and not the pair. The grid keeps its own 14px from the left, right and bottom of the window whatever Sides says: pulling the floating bar in from the edge is a judgement about the bar, and dragging every photograph sideways with it is not what that judgement was about. Page top is the gap between the bar's bottom edge and the first row of tiles, and it ships at 14 — the same as the grid's own inset, so the space it keeps under the header is the space it keeps from every other edge. So two of these move the photographs and both move them down: Top, because the tiles follow the bar rather than sliding under it, and Page top, because that is what it is for. Sides moves the bar and the count alone. Its slider ends at half this window's width and re-scales when you drag the window, but the bar stops shrinking at 560px and the margin gives way instead, so the last of that range does nothing here. No studio value — its editor's shape controls size a demo blob, so the default is what ships.",
      rows: [
        ["headerTop", "Top", 0, 300, 1],
        ["headerSide", "Sides", 0, (j) => Math.floor(j / 2), 1],
        ["pageTop", "Page top", 0, 300, 1]
      ]
    }
  ], s = {
    tint: {
      title: "Tint",
      note: "Studio's own control, and it opens at alpha 0 — a clear pane, with nothing under the text. This one is per theme, because which way the ground has to move is what the palette decides about this material. It is the bar alone; the panels that drop out of it and the count each have their own, below."
    },
    sheet: {
      title: "Panel tint",
      note: "The ground under the Sort, Filters and Stacks panels and behind the stack overlay. Frosted rather than clear: a panel of small text needs the photograph gone from under it, so this is dark in the dark theme where the bar's tint is clear. No studio value — the default is what ships."
    },
    control: {
      title: "Control fill",
      note: "The pill behind each button in the bar. This is the way out of a transparent pane: put the ground under the words rather than under the whole bar, and the photograph stays visible between them. Hover and open are washes laid over this, so a fill you make solid stays solid. No studio value — the default is what ships."
    },
    ink: {
      title: "Control text",
      note: "Everything written on the bar and its panels: the label colours are fractions of it, so this one number moves them all. The count is written in its own, below. No studio value — the default is what ships."
    },
    tally: {
      title: "Count tint",
      note: "The ground behind the number, which the bar's tint no longer decides. It is the one pane up there that is an answer rather than a control, and the tint that reads under five pills is not necessarily the one a five-digit number wants behind it. Ships equal to the bar's, so the header does not change until you move this."
    },
    tallyInk: {
      title: "Count text",
      note: "The number, the word beside it and the spinner's label, all of them fractions of this one. Separate from the control text because a ground you can move on its own is a ground whose ink has to move with it. No studio value — the default is what ships."
    }
  }, o = [
    ["r", "Red", 255],
    ["g", "Green", 255],
    ["b", "Blue", 255],
    ["a", "Alpha", 1]
  ], l = [
    [
      "renderer, language, Show Step",
      "editor plumbing — this has one renderer and no step view"
    ],
    [
      "bgType",
      "its demo owns its backdrop; here the backdrop is the grid"
    ],
    [
      "shapeWidth, shapeHeight",
      "the bar is sized by its contents and the window; the count pane's own height, and where the row sits in that window, are above"
    ],
    [
      "mergeRate, showShape1, springSizeFactor",
      "the two-blob demo, which is one pane here"
    ]
  ];
  let c = /* @__PURE__ */ $(Mt(Qd())), i = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Mt(fc())), v = /* @__PURE__ */ $(Mt(window.innerWidth));
  const h = (j) => n(d) === "light" ? j.light : j.dark, g = (j) => j in Jr ? Jr : Er, b = (j) => `rgba(${j.r}, ${j.g}, ${j.b}, ${j.a})`, _ = /* @__PURE__ */ B(() => JSON.stringify(n(c), null, 2));
  Pn(() => {
    const j = localStorage.getItem(r);
    if (j)
      try {
        w(c, Ys(JSON.parse(j)), !0);
        return;
      } catch {
      }
    Go();
  });
  function p(j) {
    w(c, Ys({ ...n(c), ...j }), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function x(j) {
    w(c, Ys(j), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function k(j) {
    p({ [j]: g(j)[j] });
  }
  function R() {
    w(d, hc(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(_)), w(u, !0);
  }
  var E = D1();
  let A;
  var L = f(E), O = m(f(L), 4), P = f(O), F = m(L, 2);
  {
    var I = (j) => {
      var W = F1();
      {
        const Xe = (He, Ie = St, Ue = St, tt = St) => {
          var be = z1();
          let Le;
          q(() => {
            Le = Fe(be, 1, "undo svelte-1hh0fwb", null, Le, { idle: !Ue() }), ae(be, "aria-label", `Reset ${Ie() ?? ""}`);
          }), V("click", be, function(...Ye) {
            tt()?.apply(this, Ye);
          }), S(He, be);
        };
        var Z = m(f(W), 2);
        it(Z, 17, () => a, Yn, (He, Ie) => {
          var Ue = O1(), tt = f(Ue), be = f(tt), Le = m(tt, 2), Ye = f(Le), Ge = m(Le, 2);
          it(Ge, 17, () => n(Ie).rows, Yn, (Ve, We) => {
            var at = /* @__PURE__ */ B(() => ta(n(We), 5));
            let mt = () => n(at)[0], vt = () => n(at)[1], lt = () => n(at)[2], wt = () => n(at)[3], At = () => n(at)[4];
            const D = /* @__PURE__ */ B(() => n(c)[mt()] !== g(mt())[mt()]), Y = /* @__PURE__ */ B(() => typeof wt() == "function" ? wt()(n(v)) : wt());
            var ge = L1();
            let Re;
            var Oe = f(ge), K = f(Oe), le = m(Oe, 2), ve = m(le, 2), Ne = m(ve, 2);
            Xe(Ne, vt, () => n(D), () => () => k(mt())), q(() => {
              Re = Fe(ge, 1, "row svelte-1hh0fwb", null, Re, { moved: n(D) }), N(K, vt()), ae(le, "min", lt()), ae(le, "max", n(Y)), ae(le, "step", At()), ae(le, "aria-label", vt()), Ir(le, n(c)[mt()]), ae(ve, "min", lt()), ae(ve, "max", n(Y)), ae(ve, "step", At()), ae(ve, "aria-label", `${vt() ?? ""} value`), Ir(ve, n(c)[mt()]);
            }), V("input", le, (X) => p({ [mt()]: Number(X.currentTarget.value) })), V("input", ve, (X) => p({ [mt()]: Number(X.currentTarget.value) })), S(Ve, ge);
          }), q(() => {
            N(be, n(Ie).title), N(Ye, n(Ie).note);
          }), S(He, Ue);
        });
        var me = m(Z, 2), ne = f(me), fe = m(me, 2), ee = f(fe), ke = m(fe, 2);
        it(ke, 17, () => Jd, Yn, (He, Ie) => {
          const Ue = /* @__PURE__ */ B(() => h(n(Ie))), tt = /* @__PURE__ */ B(() => n(c)[n(Ue)]), be = /* @__PURE__ */ B(() => n(Ie).base[n(Ue)]);
          var Le = N1(), Ye = f(Le), Ge = f(Ye), Ve = m(Ge), We = f(Ve), at = m(Ye, 2), mt = f(at), vt = m(at, 2);
          it(vt, 17, () => o, Yn, (D, Y) => {
            var ge = /* @__PURE__ */ B(() => ta(n(Y), 3));
            let Re = () => n(ge)[0], Oe = () => n(ge)[1], K = () => n(ge)[2];
            const le = /* @__PURE__ */ B(() => n(tt)[Re()] !== n(be)[Re()]);
            var ve = I1();
            let Ne;
            var X = f(ve), we = f(X), Me = m(X, 2), Te = m(Me, 2), je = m(Te, 2);
            Xe(je, Oe, () => n(le), () => () => p({
              [n(Ue)]: { ...n(tt), [Re()]: n(be)[Re()] }
            })), q(() => {
              Ne = Fe(ve, 1, "row svelte-1hh0fwb", null, Ne, { moved: n(le) }), N(we, Oe()), ae(Me, "max", K()), ae(Me, "step", K() === 1 ? 0.01 : 1), ae(Me, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${Oe() ?? ""}`), Ir(Me, n(tt)[Re()]), ae(Te, "max", K()), ae(Te, "step", K() === 1 ? 0.01 : 1), ae(Te, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${Oe() ?? ""} value`), Ir(Te, n(tt)[Re()]);
            }), V("input", Me, (De) => p({
              [n(Ue)]: {
                ...n(tt),
                [Re()]: Number(De.currentTarget.value)
              }
            })), V("input", Te, (De) => p({
              [n(Ue)]: {
                ...n(tt),
                [Re()]: Number(De.currentTarget.value)
              }
            })), S(D, ve);
          });
          var lt = m(vt, 2);
          let wt;
          var At = f(lt);
          q(
            (D, Y) => {
              N(Ge, `${s[n(Ie).dark].title ?? ""} `), N(We, n(d)), N(mt, s[n(Ie).dark].note), wt = Et(lt, "", wt, D), N(At, Y);
            },
            [
              () => ({ background: b(n(tt)) }),
              () => b(n(tt))
            ]
          ), S(He, Le);
        });
        var pe = m(ke, 2), ce = m(f(pe), 4);
        let nt;
        var Ee = f(ce), G = f(Ee), he = m(Ee, 2);
        Xe(he, () => "Blur at the edge", () => n(c).blurEdge !== Jr.blurEdge, () => () => k("blurEdge"));
        var Ae = m(pe, 2), se = m(f(Ae), 4);
        it(se, 21, () => l, Yn, (He, Ie) => {
          var Ue = /* @__PURE__ */ B(() => ta(n(Ie), 2));
          let tt = () => n(Ue)[0], be = () => n(Ue)[1];
          var Le = j1(), Ye = f(Le), Ge = f(Ye), Ve = m(Ye);
          q(() => {
            N(Ge, tt()), N(Ve, ` — ${be() ?? ""}`);
          }), S(He, Le);
        });
        var Se = m(Ae, 2), qe = m(f(Se), 4), Ze = f(qe), _e = m(Ze, 2), ze = m(_e, 2), Q = f(ze), Ce = m(qe, 2);
        q(() => {
          N(ne, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(ee, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), nt = Fe(ce, 1, "row toggle svelte-1hh0fwb", null, nt, { moved: n(c).blurEdge !== Jr.blurEdge }), Rd(G, n(c).blurEdge), N(Q, n(u) ? "Copied" : "Copy"), Ir(Ce, n(_));
        }), V("click", fe, R), V("change", G, (He) => p({ blurEdge: He.currentTarget.checked })), V("click", Ze, () => x(Er)), V("click", _e, () => x(Jr)), V("click", ze, T);
      }
      S(j, W);
    };
    J(F, (j) => {
      n(i) && j(I);
    });
  }
  q(() => {
    A = Fe(E, 1, "tuner svelte-1hh0fwb", null, A, { folded: !n(i) }), ae(O, "title", n(i) ? "Fold away" : "Open"), N(P, n(i) ? "–" : "+");
  }), Qi("innerWidth", (j) => w(v, j, !0)), V("click", O, () => w(i, !n(i))), S(e, E), xt();
}
Rt(["click", "input", "change"]);
function ro(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
Su();
var q1 = /* @__PURE__ */ C('<button role="radio"><b class="svelte-165fuzk"> </b> </button>'), H1 = /* @__PURE__ */ C('<div class="switch svelte-165fuzk" role="radiogroup" aria-label="Slider look"></div>');
function Y1(e, t) {
  yt(t, !1), Ld();
  var r = H1();
  it(r, 7, () => Sc, ({ value: a, label: s }) => a, (a, s, o) => {
    let l = () => n(s).value, c = () => n(s).label;
    var i = q1();
    let u;
    var d = f(i), v = f(d), h = m(d, 1, !0);
    q(() => {
      ae(i, "aria-checked", ya.look === l()), u = Fe(i, 1, "svelte-165fuzk", null, u, { on: ya.look === l() }), N(v, n(o) + 1), N(h, c());
    }), V("click", i, () => Dv(l())), S(a, i);
  }), S(e, r), xt();
}
Rt(["click"]);
var K1 = /* @__PURE__ */ C('<button><span class="n svelte-1n46o8q"> </span> </button>'), U1 = /* @__PURE__ */ C("<h2> </h2>"), W1 = /* @__PURE__ */ C('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), G1 = /* @__PURE__ */ C('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), X1 = /* @__PURE__ */ C('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), V1 = /* @__PURE__ */ C('<div class="tablehead svelte-1n46o8q"><!></div>'), Z1 = /* @__PURE__ */ C('<div class="muted pad svelte-1n46o8q">Loading…</div>'), J1 = /* @__PURE__ */ C("<!> <!> <!>", 1), Q1 = /* @__PURE__ */ C('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), $1 = /* @__PURE__ */ C('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), em = /* @__PURE__ */ C(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), tm = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), nm = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), rm = /* @__PURE__ */ C('<div class="empty svelte-1n46o8q"><!></div>'), am = /* @__PURE__ */ C('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), sm = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), om = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), lm = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), im = /* @__PURE__ */ C('<div class="nothing svelte-1n46o8q"><!></div>'), cm = /* @__PURE__ */ C('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div> <!>', 1);
function um(e, t) {
  yt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ $("grid"), s = /* @__PURE__ */ $(0), o = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ $(Mt([])), c = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null), u = /* @__PURE__ */ $(Mt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ $(null), v = /* @__PURE__ */ $(null), h = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), b = /* @__PURE__ */ $(null), _ = /* @__PURE__ */ $(!1), p = /* @__PURE__ */ $(!1), x = /* @__PURE__ */ $(!1), k = /* @__PURE__ */ $(!1), R = /* @__PURE__ */ $(Mt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ $(null), E = /* @__PURE__ */ $(null), A = /* @__PURE__ */ $(0), L = /* @__PURE__ */ $(null), O = /* @__PURE__ */ $(Mt({})), P = /* @__PURE__ */ $("newest");
  const F = /* @__PURE__ */ B(() => n(P) === "newest" || n(P) === "oldest");
  let I = /* @__PURE__ */ $(Mt(
    Wd()
    // "above" their days, "beside" them, or "off"
  )), j = /* @__PURE__ */ $(Mt(rv())), W = /* @__PURE__ */ $(Mt(
    Sv()
    // how large the photographs are drawn, remembered too
  )), Z = /* @__PURE__ */ $(null), me = /* @__PURE__ */ $(null), ne = /* @__PURE__ */ $(null), fe = /* @__PURE__ */ $(null), ee = /* @__PURE__ */ $(Mt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ke = /* @__PURE__ */ B(() => n(ne) ? n(fe) : n(me)), pe = /* @__PURE__ */ B(() => n(ne) ? n(ee) : n(R));
  let ce = /* @__PURE__ */ $(null), Ee = /* @__PURE__ */ $(!1), G = /* @__PURE__ */ $(Mt([])), he = /* @__PURE__ */ $(null), Ae = null;
  const se = /* @__PURE__ */ B(() => Tl[n(s)]), Se = /* @__PURE__ */ B(() => n(se).table !== !1), qe = /* @__PURE__ */ B(() => n(Se) || n(se).tree === !0), Ze = /* @__PURE__ */ B(() => n(se).sheet !== !1 && (n(i) !== null || !n(qe))), _e = /* @__PURE__ */ B(() => ({
    sort: n(P),
    ...Cl(n(j)),
    ...Object.fromEntries(Object.entries(n(O)).filter(([, M]) => M.length > 0))
  })), ze = /* @__PURE__ */ B(() => n(O).kind?.length ? { kind: n(O).kind } : {}), Q = /* @__PURE__ */ B(() => ({
    sort: "oldest",
    day: n(ne)?.day,
    ...Cl(n(j)),
    ...n(ze)
  })), Ce = /* @__PURE__ */ B(() => n(j).on ? n(j).look : "plain"), Xe = /* @__PURE__ */ B(() => n(G).map((M) => M.key)), nt = /* @__PURE__ */ B(() => ig(n(G))), He = /* @__PURE__ */ B(() => Mc(n(j)));
  Tt(() => {
    n(He), Gt(() => {
      w(G, [], !0), n(
        E
        // it would bring back stacks that are gone
      )?.undo && w(E, null);
    });
  }), Tt(() => {
    n(_e), Gt(() => {
      w(he, null);
    });
  });
  const Ie = /* @__PURE__ */ B(() => n(a) === "grid" ? `grid:${JSON.stringify(n(_e))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), Ue = /* @__PURE__ */ B(() => n(se).rule === !1 || n(u).size === 0 ? [] : n(l).filter((M) => n(u).has(M.key)).map((M) => n(se).toRule(M, n(o))).filter((M) => M && gc(n(v)?.rules ?? [], M) !== "exclude")), tt = /* @__PURE__ */ B(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), be = jd();
  function Le(M, re = null) {
    const { text: xe, again: et } = cp(M), kt = new Set(n(T)?.retries);
    re && et && kt.add(re), w(T, { text: xe, retries: kt }, !0);
  }
  function Ye() {
    const { retries: M } = n(T);
    w(T, null);
    for (const re of M) re();
  }
  async function Ge(M, re = null) {
    try {
      return n(T)?.retries.size || w(T, null), await M();
    } catch (xe) {
      return Le(xe, re), null;
    }
  }
  function Ve(M, { undo: re = null } = {}) {
    w(E, { text: M, undo: re }, !0);
  }
  const We = () => n(ke)?.refresh();
  async function at(M) {
    const re = await M;
    return n(T)?.retries.has(We) && w(T, null), re;
  }
  function mt({ error: M, ...re }) {
    return M && Le(M, We), re;
  }
  const vt = Fd(
    () => {
      w(p, !0), Ge(async () => {
        const M = n(i), re = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: xe, value: et } = await be(() => Bt.counts(M, re));
        xe || (w(v, et, !0), w(h, M, !0));
      }).finally(() => {
        w(p, !1);
      });
    },
    220
  );
  async function lt() {
    w(g, "loading");
    const M = await Ge(() => Bt.files());
    w(g, M, !0), w(_, !1), w(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function wt(M = !1) {
    if (n(a) !== "triage" || !n(Se)) {
      w(l, [], !0);
      return;
    }
    w(k, !0);
    const re = n(se).name === "source_folder" && n(o) ? { root: n(o) } : {};
    M && (re.live = "1");
    const xe = await Ge(() => Bt.screen(n(se).name, re));
    w(l, xe?.rows ?? [], !0), w(k, !1);
  }
  let At = !1;
  Tt(() => {
    n(s), n(a), Gt(() => {
      w(c, null), w(i, null), w(o, null), Oe(), n(a) === "triage" && (wt(), vt.now(), At || (At = !0, lt()));
    });
  }), Tt(() => {
    n(o), Gt(() => {
      n(a) === "triage" && (Oe(), wt());
    });
  });
  async function D() {
    await Ge(
      async () => {
        w(L, await Bt.facets(), !0);
      },
      D
    );
  }
  Pn(D), Tt(() => {
    if (!n(L)) return;
    const M = n(L).stacking?.levels ?? [];
    Gt(() => {
      const re = av(n(j), M);
      re !== n(j) && w(j, Pl(re), !0);
    });
  });
  function Y(M, re) {
    w(O, { ...n(O), [M]: re }, !0);
  }
  function ge(M) {
    if (n(se).sheet !== !1) {
      if (n(se).drill && !n(o)) {
        w(c, M.key, !0), w(
          i,
          {
            ...n(se).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(o, M.key, !0), vt();
        return;
      }
      w(c, M.key, !0), w(
        i,
        {
          ...n(se).toRule(M, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), vt();
    }
  }
  function Re(M, re, xe) {
    const et = new Set(n(u)), kt = !et.has(M.key), pn = xe && n(d) !== null ? n(l).findIndex((Ct) => Ct.key === n(d)) : -1, [kn, Yt] = pn < 0 ? [re, re] : pn < re ? [pn, re] : [re, pn];
    for (let Ct = kn; Ct <= Yt; Ct++)
      kt ? et.add(n(l)[Ct].key) : et.delete(n(l)[Ct].key);
    w(u, et, !0), w(d, M.key, !0);
  }
  function Oe() {
    w(u, /* @__PURE__ */ new Set(), !0), w(d, null);
  }
  function K(M) {
    w(i, M, !0), w(
      c,
      null
      // it no longer corresponds to a row
    ), vt();
  }
  function le(M = !1) {
    w(i, null), w(c, null), M && w(o, null), vt.now();
  }
  async function ve() {
    w(
      _,
      !0
      // the distinct-content number now says so on its face
    ), Uu(A), await wt(), vt.now();
  }
  async function Ne() {
    if (!n(i)) return;
    w(x, !0);
    const M = n(i).at === "end" ? void 0 : 0, re = await Ge(() => Bt.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(se).id} ${n(se).title}`
      },
      M
    ));
    w(x, !1), re && (w(i, null), w(c, null), await ve());
  }
  async function X() {
    const M = n(Ue);
    if (!M.length) {
      Oe();
      return;
    }
    w(x, !0);
    for (const re of M)
      if (!await Ge(() => Bt.addRule({
        column: re.column,
        op: re.op,
        value: re.value,
        decision: "exclude",
        note: `screen ${n(se).id} ${n(se).title}`
      }))) break;
    w(x, !1), Oe(), w(i, null), w(c, null), await ve();
  }
  async function we(M) {
    if (!M || Vo(n(tt), M)) return;
    w(x, !0);
    const re = await Ge(() => Bt.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(se).id} ${n(se).title}`
    }));
    w(x, !1), re && await ve();
  }
  const Me = (M) => we(pc(M.p ?? "")), Te = (M) => we(M.key);
  async function je(M) {
    w(x, !0), await Ge(() => Bt.deleteRule(M.id)), w(x, !1), await ve();
  }
  async function De(M, re) {
    w(x, !0), await Ge(() => Bt.moveRule(M.id, re)), w(x, !1), await ve();
  }
  async function rt() {
    await Ge(async () => {
      w(L, await Bt.facets(), !0);
    });
  }
  async function $e(M, re) {
    const xe = await Ge(() => Bt.override(M.s, re));
    return xe ? (w(_, !0), vt(), xe.decision) : M.o ?? null;
  }
  async function Qe(M) {
    if (n(a) !== "grid") return Bt.page(n(i), M);
    const re = n(Ie), xe = M ? 1e3 : 200, et = await at(Bt.photos({ limit: xe, ...n(_e), ...M || {} }));
    return n(G).length && re === n(Ie) && w(G, og(n(G), et.photos.map(va)), !0), et;
  }
  const te = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Ke(M, re, xe, et = !1) {
    if (n(a) === "grid") {
      if (n(Ee) && !n(ne)) {
        if (et && n(he) !== null) {
          const kt = n(me)?.itemsBetween(n(he), xe) ?? [];
          w(G, Js(n(G), kt.map(va), !pt(M)), !0);
        } else
          w(G, Ul(n(G), va(M)), !0);
        w(he, xe, !0);
        return;
      }
      ot(M, re, xe);
      return;
    }
    Ge(() => Bt.revealOrigin(M.id));
  }
  function ot(M, re, xe) {
    w(
      Z,
      {
        name: M.k ?? null,
        frames: te(M),
        cover: M.id,
        origin: re && n1(re),
        prints: re ? r1(re) : /* @__PURE__ */ new Map(),
        at: xe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const pt = (M) => n(G).some((re) => re.key === Ts(M));
  function Pt(M, re) {
    Ae = {
      from: n(G),
      adding: M === null || !pt(M)
    }, re !== null && w(he, re, !0);
  }
  function It(M) {
    w(G, Js(Ae.from, M.map(va), Ae.adding), !0);
  }
  function Dt() {
    Ae = null;
  }
  function Xt() {
    w(G, [], !0), w(he, null);
  }
  function Vt() {
    const M = n(G);
    Xt(), !(M.length < 2) && Ve("Selection cleared", {
      undo: () => {
        w(Ee, !0), w(G, M, !0);
      }
    });
  }
  function Ht(M, re) {
    w(Ee, !0), w(G, Ul(n(G), va(M)), !0), w(he, re, !0);
  }
  async function Lt(M, re = !1) {
    const xe = n(Ie), { from: et, items: kt } = await n(me)?.dayAround(M) ?? { from: M, items: [] };
    !kt.length || xe !== n(Ie) || (w(Ee, !0), w(G, Js(n(G), kt.map(va), re || !kt.every(pt)), !0), w(he, et, !0));
  }
  function nn(M, re) {
    n(Ee) ? Lt(re) : M && Fn({ day: M }, re);
  }
  const oe = /* @__PURE__ */ B(() => n(Z) !== null && ro(n(Z).at, -1, n(pe).count, n(pe).exhausted) !== null), Pe = /* @__PURE__ */ B(() => n(Z) !== null && ro(n(Z).at, 1, n(pe).count, n(pe).exhausted) !== null), Be = 120;
  let dt = !1, Nt = 0;
  async function un(M, re = !1) {
    const xe = performance.now();
    if (!n(Z) || dt || re && xe - Nt < Be) return;
    const et = ro(n(Z).at, M, n(pe).count, n(pe).exhausted);
    if (et !== null) {
      Nt = xe, dt = !0;
      try {
        const kt = await n(ke)?.walkTo(et);
        if (!kt || !n(Z)) return;
        ot(kt.item, kt.tile, et), n(Z).still = !0;
      } finally {
        dt = !1;
      }
    }
  }
  Tt(() => {
    const M = n(Z)?.at;
    if (M === void 0) return;
    const re = setTimeout(
      () => {
        for (const xe of [M + 1, M - 1]) {
          const et = xe >= 0 && xe < n(pe).count ? n(ke)?.tileAt(xe)?.item : null;
          et && (new Image().src = `/d/${et.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(re);
  });
  async function _t() {
    const M = n(Z)?.at ?? null;
    w(Z, null), await Hr(), M !== null && n(ke)?.focusTile(M);
  }
  function Cn(M) {
    Ge(() => Bt.revealPhoto(M.id));
  }
  let Zt = /* @__PURE__ */ $(!1);
  async function _r(M) {
    if (n(Zt)) return !1;
    w(Zt, !0);
    try {
      return await Ge(async () => (await Bt.fixStack(M), !0)) ? (n(
        ne
        // hidden, so it waits until it is shown
      ) && n(me)?.refresh(), await n(ke)?.refresh(), !0) : !1;
    } finally {
      w(Zt, !1);
    }
  }
  async function Ur(M, re) {
    const { frames: xe, cover: et, taken: kt } = n(Z), pn = M === "cover" ? vp(xe, re) : M === "remove" ? pp(re) : gp(xe, kt);
    if (!await _r(pn) || (Ve(M === "reset" && xe.length === 1 ? "Put back in its stack" : hn[M]), !n(Z))) return;
    const kn = M === "remove" ? xe.filter((lr) => lr.id !== re.id) : xe, Yt = M === "cover" ? re : kn.find((lr) => lr.id === et) ?? kn[0], Ct = await n(ke)?.indexOf(Yt.id) ?? -1;
    if (!n(Z)) return;
    if (Ct < 0) {
      w(Z, null);
      return;
    }
    const { item: Sn, tile: Lr } = n(ke).tileAt(Ct);
    ot(Sn, Lr, Ct), n(Z).still = !0, n(Z).taken = M === "remove" ? [...kt, re.s] : M === "reset" ? [] : kt;
  }
  const hn = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Jt() {
    const [M] = n(G)[0].ids, { photos: re } = n(nt);
    if (!await _r(hp(n(G)))) return;
    Xt(), Ve(`Stacked ${ht(re)} photos`);
    const xe = await n(me)?.indexOf(M) ?? -1;
    xe >= 0 && n(me).flash(xe);
  }
  function jn(M, re, xe, et, kt) {
    w(ce, { item: M, tile: re, at: xe, x: et, y: kt }, !0);
  }
  function ar() {
    const M = n(ce)?.at ?? null;
    w(ce, null), M !== null && n(ke)?.focusTile(M);
  }
  function sr({ item: M, tile: re, at: xe }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => ot(M, re, xe)
      },
      ...n(ne) ? [] : [
        {
          label: "Same day",
          run: () => Fn({ photo: M.id }, xe)
        }
      ],
      { label: "Show in folder", run: () => Cn(M) },
      ...n(ne) ? [] : [
        {
          label: pt(M) ? "Deselect" : "Select",
          run: () => Ht(M, xe)
        }
      ],
      ...n(Ee) && !n(ne) && n(F) && n(I) !== "off" ? [{ label: "Select whole day", run: () => Lt(xe, !0) }] : []
    ];
  }
  const ca = (M) => Bt.day({ photo: M, ...n(ze) }).catch(() => null), Cr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function zn(M, re) {
    const xe = await Ge(() => Bt.day({ ...M, ...n(ze) }), re);
    return xe && !xe.day && Ve("That photo has no date, so it is not in any day"), xe?.day ? xe : null;
  }
  let xn = null;
  async function Fn(M, re) {
    const xe = await zn(M, () => Fn(M, re));
    if (!xe || n(ne)) return;
    const et = M.photo ?? null;
    w(Z, null), xn = re, n(
      me
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: et, entered: !0 }, "", Cr(xe.day)), w(ne, { ...xe, photo: et }, !0);
  }
  async function La(M) {
    const re = await zn({ day: M }, () => La(M));
    !re || !n(ne) || (history.replaceState({ ...history.state, photo: null }, "", Cr(re.day)), w(ne, { ...re, photo: null }, !0));
  }
  function ua() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Cr(null)), es();
  }
  async function es() {
    w(Z, null), w(ce, null), n(ne) && (w(ne, null), await Hr(), xn !== null && n(me)?.flash(xn), xn = null);
  }
  async function da() {
    const M = new URLSearchParams(location.search).get("day"), re = M ? await zn({ day: M }, da) : null;
    if (!re) {
      es();
      return;
    }
    w(Z, null), w(ce, null), w(ne, { ...re, photo: history.state?.photo ?? null }, !0);
  }
  Pn(da), Tt(() => {
    const M = n(ne)?.photo, re = n(fe);
    !M || !re || Gt(async () => {
      const xe = await re.indexOf(M);
      xe < 0 || n(ne)?.photo !== M || (await re.walkTo(xe), re.flash(xe));
    });
  });
  const ts = (M) => at(Bt.photos({ limit: 500, ...n(Q), ...M || {} }));
  async function y() {
    const { photos: M } = n(nt);
    try {
      await navigator.clipboard.writeText(ug(
        {
          stacking: n(j),
          sort: n(P),
          filters: n(O)
        },
        n(G)
      )), Ve(`Copied the ${M === 1 ? "id" : "ids"} of ${ht(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function z(M) {
    M.key !== "Escape" || n(a) !== "grid" || n(Z) || n(ce) || document.querySelector(".popover") || (n(ne) ? ua() : n(G).length ? Vt() : w(Ee, !1));
  }
  Tt(() => {
    document.title = n(ne) ? `${Fr(n(ne).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var H = cm();
  zt("popstate", fn, da), zt("keydown", fn, z, !0);
  var U = Je(H);
  {
    var ie = (M) => {
      {
        let re = /* @__PURE__ */ B(() => n(F) ? n(I) : null), xe = /* @__PURE__ */ B(() => n(j).on && n(G).length > 1 ? Jt : null);
        op(M, {
          get facets() {
            return n(L);
          },
          get filters() {
            return n(O);
          },
          get sort() {
            return n(P);
          },
          get dates() {
            return n(re);
          },
          get stacking() {
            return n(j);
          },
          get total() {
            return n(pe).total;
          },
          get tiles() {
            return n(pe).tiles;
          },
          get stacked() {
            return n(pe).stacked;
          },
          get loading() {
            return n(pe).loading;
          },
          get day() {
            return n(ne);
          },
          onday: La,
          onleaveday: ua,
          get selecting() {
            return n(Ee);
          },
          get selectedTally() {
            return n(nt);
          },
          onfilter: Y,
          onsort: (et) => w(P, et, !0),
          ondates: (et) => w(I, Gd(et), !0),
          onstack: (et) => w(j, Pl(et), !0),
          get size() {
            return n(W);
          },
          onzoom: (et) => w(W, Ev(et), !0),
          onclear: () => w(O, {}, !0),
          onselecting: (et) => {
            w(Ee, et, !0), et || Vt();
          },
          oncopy: y,
          get onstackthese() {
            return n(xe);
          },
          get fixing() {
            return n(Zt);
          },
          ondeselect: Vt,
          ontriage: () => w(a, "triage")
        });
      }
    };
    J(U, (M) => {
      n(a) === "grid" && M(ie);
    });
  }
  var ue = m(U, 2);
  {
    var ye = (M) => {
      B1(M, {});
    };
    J(ue, (M) => {
      r && M(ye);
    });
  }
  var st = m(ue, 2);
  let gt;
  var Ot = f(st);
  {
    var vn = (M) => {
      var re = Q1(), xe = f(re), et = m(xe, 4);
      it(et, 21, () => Tl, Yn, (Wt, En, ir) => {
        var jt = K1();
        let Mn;
        var Xn = f(jt), wr = f(Xn), rn = m(Xn, 1, !0);
        q(() => {
          Mn = Fe(jt, 1, "nav svelte-1n46o8q", null, Mn, { on: ir === n(s) }), ae(jt, "aria-current", ir === n(s) ? "page" : void 0), N(wr, n(En).id), N(rn, n(En).title);
        }), V("click", jt, () => w(s, ir, !0)), S(Wt, jt);
      });
      var kt = m(et, 2);
      {
        var pn = (Wt) => {
          var En = U1(), ir = f(En);
          q(() => N(ir, n(se).picker)), S(Wt, En);
        };
        J(kt, (Wt) => {
          n(se).picker && Wt(pn);
        });
      }
      var kn = m(kt, 2);
      {
        var Yt = (Wt) => {
          var En = J1(), ir = Je(En);
          {
            var jt = (rn) => {
              var gn = V1(), mn = f(gn);
              {
                var Vn = (ur) => {
                  var dr = W1(), bn = Je(dr), fr = /* @__PURE__ */ B(() => le.bind(null, !0)), Oa = m(bn, 2), Ia = f(Oa);
                  q(() => N(Ia, `in ${n(o) ?? ""}`)), V("click", bn, function(...Na) {
                    n(fr)?.apply(this, Na);
                  }), S(ur, dr);
                }, cr = (ur) => {
                  var dr = X1(), bn = Je(dr), fr = f(bn), Oa = m(bn, 2);
                  {
                    var Ia = (Na) => {
                      var Nc = G1();
                      S(Na, Nc);
                    };
                    J(Oa, (Na) => {
                      n(l)[0]?.scope === "whole inventory" && Na(Ia);
                    });
                  }
                  q(() => N(fr, n(se).relive)), V("click", bn, () => wt(!0)), S(ur, dr);
                };
                J(mn, (ur) => {
                  n(se).drill && n(o) ? ur(Vn) : ur(cr, -1);
                });
              }
              S(rn, gn);
            };
            J(ir, (rn) => {
              (n(se).drill && n(o) || n(se).relive) && rn(jt);
            });
          }
          var Mn = m(ir, 2);
          {
            var Xn = (rn) => {
              var gn = Z1();
              S(rn, gn);
            };
            J(Mn, (rn) => {
              n(k) && rn(Xn);
            });
          }
          var wr = m(Mn, 2);
          {
            let rn = /* @__PURE__ */ B(() => n(v)?.rules ?? []);
            p1(wr, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(se);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(rn);
              },
              get picked() {
                return n(c);
              },
              onpick: ge,
              oncheck: Re
            });
          }
          S(Wt, En);
        };
        J(kn, (Wt) => {
          n(Se) && Wt(Yt);
        });
      }
      var Ct = m(kn, 2);
      {
        var Sn = (Wt) => {
          C1(Wt, {
            get root() {
              return Aa;
            },
            get version() {
              return n(A);
            },
            get excludedDirs() {
              return n(tt);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(x);
            },
            onload: (En) => Ge(() => Bt.tree(En)),
            onpick: ge,
            onexclude: Te
          });
        };
        J(Ct, (Wt) => {
          n(se).tree && Wt(Sn);
        });
      }
      var Lr = m(Ct, 2);
      {
        let Wt = /* @__PURE__ */ B(() => n(v)?.rules ?? []), En = /* @__PURE__ */ B(() => n(v)?.unmatched ?? null);
        sg(Lr, {
          get rules() {
            return n(Wt);
          },
          get unmatched() {
            return n(En);
          },
          get busy() {
            return n(x);
          },
          ondelete: je,
          onmove: De
        });
      }
      var lr = m(Lr, 2);
      Zp(lr, { oncomplete: rt }), V("click", xe, () => w(a, "grid")), S(M, re);
    };
    J(Ot, (M) => {
      n(a) === "triage" && M(vn);
    });
  }
  var or = m(Ot, 2), Wr = f(or);
  {
    var dn = (M) => {
      var re = am(), xe = Je(re), et = f(xe), kt = m(xe, 2), pn = f(kt), kn = m(kt, 2);
      Kh(kn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(b);
        },
        get stale() {
          return n(_);
        },
        get busy() {
          return n(p);
        },
        onfiles: lt
      });
      var Yt = m(kn, 2);
      {
        var Ct = (jt) => {
          Dp(jt, {});
        };
        J(Yt, (jt) => {
          n(se).name === "dimensions" && jt(Ct);
        });
      }
      var Sn = m(Yt, 2);
      {
        var Lr = (jt) => {
          var Mn = $1(), Xn = f(Mn), wr = f(Xn), rn = m(Xn, 2), gn = f(rn);
          {
            var mn = (bn) => {
              var fr = an("Already excluded.");
              S(bn, fr);
            }, Vn = (bn) => {
              var fr = an();
              q(
                (Oa, Ia) => N(fr, `Saves ${Oa ?? ""} exclude ${n(Ue).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ia ?? ""}`),
                [
                  () => ht(n(Ue).length),
                  () => n(Ue).length < n(u).size ? ` ${ht(n(u).size - n(Ue).length)} already excluded.` : ""
                ]
              ), S(bn, fr);
            };
            J(gn, (bn) => {
              n(Ue).length ? bn(Vn, -1) : bn(mn);
            });
          }
          var cr = m(rn, 2), ur = f(cr), dr = m(cr, 2);
          q(
            (bn, fr) => {
              N(wr, `${bn ?? ""} ticked`), cr.disabled = n(x) || !n(Ue).length, N(ur, fr), dr.disabled = n(x);
            },
            [
              () => ht(n(u).size),
              () => n(x) ? "Saving…" : `Exclude ${ht(n(Ue).length)}`
            ]
          ), V("click", cr, X), V("click", dr, Oe), S(jt, Mn);
        };
        J(Sn, (jt) => {
          n(u).size && jt(Lr);
        });
      }
      var lr = m(Sn, 2);
      {
        let jt = /* @__PURE__ */ B(() => n(h) === n(i) ? n(v) : null);
        eg(lr, {
          get candidate() {
            return n(i);
          },
          get screen() {
            return n(se);
          },
          get saving() {
            return n(x);
          },
          get counts() {
            return n(jt);
          },
          get busy() {
            return n(p);
          },
          onedit: K,
          onconfirm: Ne,
          onclear: le
        });
      }
      var Wt = m(lr, 2);
      {
        var En = (jt) => {
          var Mn = em(), Xn = f(Mn), wr = f(Xn);
          {
            var rn = (mn) => {
              var Vn = an("No kept files match.");
              S(mn, Vn);
            }, gn = (mn) => {
              var Vn = an();
              q((cr) => N(Vn, `${cr ?? ""} files${n(R).loading ? " · loading…" : ""}`), [() => ht(n(R).total ?? n(R).count)]), S(mn, Vn);
            };
            J(wr, (mn) => {
              n(R).exhausted && !n(R).count ? mn(rn) : mn(gn, -1);
            });
          }
          S(jt, Mn);
        }, ir = (jt) => {
          var Mn = rm(), Xn = f(Mn);
          {
            var wr = (gn) => {
              var mn = tm();
              S(gn, mn);
            }, rn = (gn) => {
              var mn = nm(), Vn = Je(mn), cr = f(Vn), ur = m(Vn, 2), dr = f(ur);
              q(() => {
                N(cr, `${n(se).prompt ?? ""} on the left`), N(dr, `Its files appear here${n(se).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), S(gn, mn);
            };
            J(Xn, (gn) => {
              n(se).sheet === !1 ? gn(wr) : gn(rn, -1);
            });
          }
          S(jt, Mn);
        };
        J(Wt, (jt) => {
          n(Ze) ? jt(En) : jt(ir, -1);
        });
      }
      q(() => {
        N(et, n(se).title), N(pn, n(se).blurb);
      }), S(M, re);
    };
    J(Wr, (M) => {
      n(a) === "triage" && M(dn);
    });
  }
  var ct = m(Wr, 2);
  {
    var Qt = (M) => {
      var re = On(), xe = Je(re);
      _s(xe, () => n(a), (et) => {
        {
          let kt = /* @__PURE__ */ B(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), pn = /* @__PURE__ */ B(() => n(a) === "triage"), kn = /* @__PURE__ */ B(() => n(a) === "grid" && n(Ee)), Yt = /* @__PURE__ */ B(() => n(a) === "grid" ? n(Ce) : "plain"), Ct = /* @__PURE__ */ B(() => n(a) === "grid" ? n(W) : void 0), Sn = /* @__PURE__ */ B(() => !n(ne)), Lr = /* @__PURE__ */ B(() => n(a) === "grid" && n(F) ? n(P) : null), lr = /* @__PURE__ */ B(() => n(a) === "grid" ? jn : null);
          wn(
            oi(et, {
              get key() {
                return n(Ie);
              },
              fetchPage: Qe,
              get total() {
                return n(kt);
              },
              get triage() {
                return n(pn);
              },
              get excludedDirs() {
                return n(tt);
              },
              get selecting() {
                return n(kn);
              },
              get selectedKeys() {
                return n(Xe);
              },
              get look() {
                return n(Yt);
              },
              get tall() {
                return n(Ct);
              },
              get active() {
                return n(Sn);
              },
              get dated() {
                return n(Lr);
              },
              get dates() {
                return n(I);
              },
              onDay: nn,
              get onMenu() {
                return n(lr);
              },
              onActivate: Ke,
              onOverride: $e,
              onExcludeFolder: Me,
              onSweepStart: Pt,
              onSweepMove: It,
              onSweepEnd: Dt,
              onState: (Wt) => w(R, { ...n(R), ...mt(Wt) }, !0)
            }),
            (Wt) => w(me, Wt, !0),
            () => n(me)
          );
        }
      }), S(M, re);
    };
    J(ct, (M) => {
      (n(Ze) || n(a) === "grid") && M(Qt);
    });
  }
  var zr = m(ct, 2);
  {
    var Gr = (M) => {
      var re = im(), xe = f(re);
      {
        var et = (Yt) => {
          var Ct = sm(), Sn = m(Je(Ct), 2);
          V("click", Sn, ua), S(Yt, Ct);
        }, kt = (Yt) => {
          var Ct = om(), Sn = m(Je(Ct), 2);
          V("click", Sn, () => w(O, {}, !0)), S(Yt, Ct);
        }, pn = /* @__PURE__ */ B(() => Object.values(n(O)).some((Yt) => Yt.length)), kn = (Yt) => {
          var Ct = lm(), Sn = m(Je(Ct), 2);
          V("click", Sn, () => location.assign("/add")), S(Yt, Ct);
        };
        J(xe, (Yt) => {
          n(ne) ? Yt(et) : n(pn) ? Yt(kt, 1) : Yt(kn, -1);
        });
      }
      S(M, re);
    };
    J(zr, (M) => {
      n(a) === "grid" && n(pe).total === 0 && !n(pe).loading && M(Gr);
    });
  }
  var Ac = m(zr, 2);
  {
    var Rc = (M) => {
      {
        let re = /* @__PURE__ */ B(() => JSON.stringify(n(Q)));
        wn(
          oi(M, {
            get key() {
              return n(re);
            },
            fetchPage: ts,
            get look() {
              return n(Ce);
            },
            get tall() {
              return n(W);
            },
            onMenu: jn,
            onActivate: Ke,
            onState: (xe) => w(ee, { ...n(ee), ...mt(xe) }, !0)
          }),
          (xe) => w(fe, xe, !0),
          () => n(fe)
        );
      }
    };
    J(Ac, (M) => {
      n(ne) && M(Rc);
    });
  }
  var $o = m(st, 2);
  {
    var Pc = (M) => {
      {
        let re = /* @__PURE__ */ B(() => n(ne) ? null : (xe) => Fn({ photo: xe }, n(Z).at));
        Op(M, {
          get frames() {
            return n(Z).frames;
          },
          get cover() {
            return n(Z).cover;
          },
          get origin() {
            return n(Z).origin;
          },
          get prints() {
            return n(Z).prints;
          },
          get name() {
            return n(Z).name;
          },
          get still() {
            return n(Z).still;
          },
          get fixing() {
            return n(Zt);
          },
          onfix: Ur,
          caption: ca,
          get onsameday() {
            return n(re);
          },
          get back() {
            return n(oe);
          },
          get forward() {
            return n(Pe);
          },
          onstep: un,
          onreveal: Cn,
          onclose: _t
        });
      }
    };
    J($o, (M) => {
      n(Z) && M(Pc);
    });
  }
  var el = m($o, 2);
  {
    var Cc = (M) => {
      {
        let re = /* @__PURE__ */ B(() => sr(n(ce)));
        ac(M, {
          get x() {
            return n(ce).x;
          },
          get y() {
            return n(ce).y;
          },
          get items() {
            return n(re);
          },
          onclose: ar
        });
      }
    };
    J(el, (M) => {
      n(ce) && M(Cc);
    });
  }
  var Ns = m(el, 2);
  let tl;
  var nl = f(Ns);
  {
    var zc = (M) => {
      {
        let re = /* @__PURE__ */ B(() => n(T)?.text), xe = /* @__PURE__ */ B(() => n(T)?.retries.size ? { label: "Try again", run: Ye } : null);
        li(M, {
          error: !0,
          get text() {
            return n(re);
          },
          get action() {
            return n(xe);
          },
          onclose: () => w(T, null)
        });
      }
    };
    J(nl, (M) => {
      n(T) && M(zc);
    });
  }
  var Lc = m(nl, 2);
  {
    var Oc = (M) => {
      var re = On(), xe = Je(re);
      _s(xe, () => n(E), (et) => {
        {
          let kt = /* @__PURE__ */ B(() => n(E)?.text), pn = /* @__PURE__ */ B(() => n(E)?.undo ? { label: "Undo", run: n(E).undo } : null);
          li(et, {
            get text() {
              return n(kt);
            },
            get action() {
              return n(pn);
            },
            onclose: () => w(E, null)
          });
        }
      }), S(M, re);
    };
    J(Lc, (M) => {
      n(E) && M(Oc);
    });
  }
  var Ic = m(Ns, 2);
  Y1(Ic, {}), q(() => {
    gt = Fe(st, 1, "shell", null, gt, { bare: n(a) === "grid" }), tl = Fe(Ns, 1, "status", null, tl, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(Z) || n(Ee) && !n(ne))
    });
  }), S(e, H), xt();
}
Rt(["click"]);
qf();
Go();
dd(location.pathname === "/add" ? Dh : um, { target: document.getElementById("app") });
