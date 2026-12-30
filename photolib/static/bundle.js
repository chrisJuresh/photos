var nl = Array.isArray, Xd = Array.prototype.indexOf, jo = Array.prototype.includes, al = Array.from, Vd = Object.defineProperty, Pr = Object.getOwnPropertyDescriptor, Jd = Object.getOwnPropertyDescriptors, hu = Object.prototype, Zd = Array.prototype, ii = Object.getPrototypeOf, Bi = Object.isExtensible;
function ks(n) {
  return typeof n == "function";
}
const $t = () => {
};
function Qd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function vu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function ci(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function ls(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Un = 2, Os = 4, rl = 8, gu = 1 << 24, Pa = 16, Oa = 32, mr = 64, Il = 128, za = 512, Nn = 1024, In = 2048, Ha = 4096, oa = 8192, ya = 16384, hs = 32768, Dl = 1 << 25, _r = 65536, Bo = 1 << 17, $d = 1 << 18, Bs = 1 << 19, ef = 1 << 20, Za = 1 << 25, ds = 65536, Ho = 1 << 21, Ts = 1 << 22, zr = 1 << 23, Or = Symbol("$state"), pu = Symbol("legacy props"), tf = Symbol(""), mu = Symbol("attributes"), Fl = Symbol("class"), jl = Symbol("style"), Bl = Symbol("text"), Oo = Symbol("form reset"), _o = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), nf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function _u(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function af() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function rf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function sf(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function of() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function lf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function cf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function uf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function df() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ff() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function hf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function vf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const gf = 1, pf = 2, bu = 4, mf = 8, _f = 16, bf = 1, wf = 4, yf = 8, xf = 16, kf = 1, Sf = 2, Mf = 4, wu = 1, Ef = 2, Cn = Symbol("uninitialized"), Tf = "http://www.w3.org/1999/xhtml";
function Af() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Rf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Pf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function yu(n) {
  return n === this.v;
}
function zf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function xu(n) {
  return !zf(n, this.v);
}
const Of = [];
function Hi(n, t = !1, a = !1) {
  return Lo(n, /* @__PURE__ */ new Map(), "", Of, null, a);
}
function Lo(n, t, a, r, s = null, o = !1) {
  if (typeof n == "object" && n !== null) {
    var l = t.get(n);
    if (l !== void 0) return l;
    if (n instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(n)
    );
    if (n instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(n)
    );
    if (nl(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Lo(u, t, a, r, null, o));
      }
      return i;
    }
    if (ii(n) === hu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Lo(
          // @ts-expect-error
          n[d],
          t,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (n instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(n)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    n.toJSON == "function" && !o)
      return Lo(
        /** @type {T & { toJSON(): any } } */
        n.toJSON(),
        t,
        a,
        r,
        // Associate the instance with the toJSON clone
        n
      );
  }
  if (n instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      n
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(n)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      n
    );
  }
}
let Vn = null;
function Ls(n) {
  Vn = n;
}
function Ft(n, t = !1, a) {
  Vn = {
    p: Vn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Ut
    ),
    l: null
  };
}
function jt(n) {
  var t = (
    /** @type {ComponentContext} */
    Vn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      qu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Vn = t.p, n ?? /** @type {T} */
  {};
}
function ku() {
  return !0;
}
let rs = [];
function Su() {
  var n = rs;
  rs = [], Qd(n);
}
function Fa(n) {
  if (rs.length === 0 && !io) {
    var t = rs;
    queueMicrotask(() => {
      t === rs && Su();
    });
  }
  rs.push(n);
}
function Lf() {
  for (; rs.length > 0; )
    Su();
}
function Mu(n) {
  var t = Ut;
  if (t === null)
    return Qt.f |= zr, n;
  if ((t.f & hs) === 0 && (t.f & Os) === 0)
    throw n;
  Ar(n, t);
}
function Ar(n, t) {
  if (!(t !== null && (t.f & ya) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Il) !== 0) {
        if ((t.f & hs) === 0)
          throw n;
        try {
          t.b.error(n);
          return;
        } catch (a) {
          n = a;
        }
      }
      t = t.parent;
    }
    throw n;
  }
}
const Cf = -7169;
function An(n, t) {
  n.f = n.f & Cf | t;
}
function ui(n) {
  (n.f & za) !== 0 || n.deps === null ? An(n, Nn) : An(n, Ha);
}
function Eu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Un) === 0 || (t.f & ds) === 0 || (t.f ^= ds, Eu(
        /** @type {Derived} */
        t.deps
      ));
}
function Tu(n, t, a) {
  (n.f & In) !== 0 ? t.add(n) : (n.f & Ha) !== 0 && a.add(n), Eu(n.deps), An(n, Nn);
}
let So = !1;
function Nf(n) {
  var t = So;
  try {
    return So = !1, [n(), So];
  } finally {
    So = t;
  }
}
function di(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Fa(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let qi = !1;
function If() {
  qi || (qi = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Oo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Df(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  yo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function er(n) {
  var t = Qt, a = Ut;
  La(null), $a(null);
  try {
    return n();
  } finally {
    La(t), $a(a);
  }
}
function Ff(n, t, a, r = a) {
  n.addEventListener(t, () => er(a));
  const s = (
    /** @type {any} */
    n[Oo]
  );
  s ? n[Oo] = () => {
    s(), r(!0);
  } : n[Oo] = () => r(!0), If();
}
function Au(n) {
  let t = 0, a = fs(0), r;
  return () => {
    pi() && (e(a), sl(() => (t === 0 && (r = bn(() => n(() => co(a)))), t += 1, () => {
      Fa(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, co(a));
      });
    })));
  };
}
var jf = _r | Bs;
function Bf(n, t, a, r) {
  new Hf(n, t, a, r);
}
class Hf {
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
  #n = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #r;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #a = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #g = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #p = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #_ = Au(() => (this.#d = fs(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, a, r, s) {
    this.#e = t, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Ut
      );
      l.b = this, l.f |= Il, r(o);
    }, this.parent = /** @type {Effect} */
    Ut.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = qs(() => {
      this.#h();
    }, jf);
  }
  #m() {
    try {
      this.#o = Aa(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    Fa(s), a && (this.#i = Aa(() => {
      a(
        this.#e,
        () => t,
        () => r
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #b(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        Pf();
        return;
      }
      a = !0, r && vf(), this.#i !== null && cs(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Ar(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Aa(() => t(this.#e)), Fa(() => {
      var a = this.#s = document.createDocumentFragment(), r = vr();
      a.append(r), this.#o = this.#v(() => Aa(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, cs(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Yt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Aa(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        _i(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Aa(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Yt
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Tu(t, this.#f, this.#p);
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
    var a = Ut, r = Qt, s = Vn;
    $a(this.#r), La(this.#r), Ls(this.#r.ctx);
    try {
      return Lr.ensure(), t();
    } catch (o) {
      return Mu(o), null;
    } finally {
      $a(a), La(r), Ls(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && cs(this.#a, () => {
      this.#a = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, a) {
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Fa(() => {
      this.#u = !1, this.#d && Cs(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#_(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Yt?.is_fork ? (this.#o && Yt.skip_effect(this.#o), this.#a && Yt.skip_effect(this.#a), this.#i && Yt.skip_effect(this.#i), Yt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (va(this.#o), this.#o = null), this.#a && (va(this.#a), this.#a = null), this.#i && (va(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Aa(() => {
            var i = (
              /** @type {Effect} */
              Ut
            );
            i.b = this, i.f |= Il, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Ar(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Fa(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Ar(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Ar(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function qf(n, t, a, r) {
  const s = fo;
  var o = n.filter((p) => !p.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ut
  ), c = Wf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & ya) === 0) {
      c();
      try {
        r([...l, ...p]);
      } catch (x) {
        Ar(x, i);
      }
      qo();
    }
  }
  var m = Ru();
  if (a.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function h() {
    Promise.all(a.map((p) => /* @__PURE__ */ Yf(p))).then(d).catch((p) => Ar(p, i)).finally(m);
  }
  u ? u.then(() => {
    c(), h(), qo();
  }) : h();
}
function Wf() {
  var n = (
    /** @type {Effect} */
    Ut
  ), t = Qt, a = Vn, r = (
    /** @type {Batch} */
    Yt
  );
  return function(o = !0) {
    $a(n), La(t), Ls(a), o && (n.f & ya) === 0 && (r?.activate(), r?.apply());
  };
}
function qo(n = !0) {
  $a(null), La(null), Ls(null), n && Yt?.deactivate();
}
function Ru() {
  var n = (
    /** @type {Effect} */
    Ut
  ), t = n.b, a = (
    /** @type {Batch} */
    Yt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function fo(n) {
  var t = Un | In;
  return Ut !== null && (Ut.f |= Bs), {
    ctx: Vn,
    deps: null,
    effects: null,
    equals: yu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Cn
    ),
    wv: 0,
    parent: Ut,
    ac: null
  };
}
const eo = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Yf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ut
  );
  r === null && af();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = fs(
    /** @type {V} */
    Cn
  ), l = !Qt, i = /* @__PURE__ */ new Set();
  return sh(() => {
    var c = (
      /** @type {Effect} */
      Ut
    ), u = vu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (p) => {
        p !== _o && u.reject(p);
      }).finally(qo);
    } catch (p) {
      u.reject(p), qo();
    }
    var d = (
      /** @type {Batch} */
      Yt
    );
    if (l) {
      if ((c.f & hs) !== 0)
        var m = Ru();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(eo);
      else
        for (const p of i.values())
          p.reject(eo);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (p, x = void 0) => {
      m?.(), i.delete(u), x !== eo && (d.activate(), x ? (o.f |= zr, Cs(o, x)) : ((o.f & zr) !== 0 && (o.f ^= zr), Cs(o, p)), d.deactivate());
    };
    u.promise.then(h, (p) => h(null, p || "unknown"));
  }), yo(() => {
    for (const c of i)
      c.reject(eo);
  }), new Promise((c) => {
    function u(d) {
      function m() {
        d === s ? c(o) : u(s);
      }
      d.then(m, m);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function W(n) {
  const t = /* @__PURE__ */ fo(n);
  return Gu(t), t;
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  const t = /* @__PURE__ */ fo(n);
  return t.equals = xu, t;
}
function Uf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      va(
        /** @type {Effect} */
        t[a]
      );
  }
}
function fi(n) {
  var t, a = Ut, r = n.parent;
  if (!br && r !== null && n.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ya | oa)) !== 0)
    return Af(), n.v;
  $a(r);
  try {
    n.f &= ~ds, Uf(n), t = Zu(n);
  } finally {
    $a(a);
  }
  return t;
}
function Pu(n) {
  var t = fi(n);
  if (!n.equals(t) && (n.wv = Vu(), (!Yt?.is_fork || n.deps === null) && (Yt !== null ? (Yt.capture(n, t, !0), Hl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    An(n, Nn);
    return;
  }
  br || (ja !== null ? (pi() || Yt?.is_fork) && ja.set(n, t) : ui(n));
}
function Kf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && er(() => {
        t.ac.abort(_o), t.ac = null;
      }), t.fn !== null && (t.teardown = $t), ho(t, 0), mi(t));
}
function zu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Ns(t);
}
let vl = null, gs = null, Yt = null, Hl = null, ja = null, ql = null, io = !1, gl = !1, Ss = null, Co = null;
var Wi = 0;
let Gf = 1;
class Lr {
  id = Gf++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #n = null;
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
  #r = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #a = /* @__PURE__ */ new Map();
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
  #g = [];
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
  #p = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    gs === null ? vl = gs = this : (gs.#t = this, this.#n = gs), gs = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var t = r, a = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          a = !0;
          break;
        }
        t = t.parent;
      }
      if (!a)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#p.delete(t);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(t, a = (r) => this.schedule(r)) {
    var r = this.#f.get(t);
    if (r) {
      this.#f.delete(t);
      for (var s of r.d)
        An(s, In), a(s);
      for (s of r.m)
        An(s, Ha), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Wi++ > 1e3 && (this.#v(), Vf());
    for (const c of this.#c)
      this.#u.delete(c), An(c, In), this.schedule(c);
    for (const c of this.#u)
      An(c, Ha), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Ss = [], r = [], s = Co = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Cu(c), this.#_() || this.discard(), u;
      }
    if (Yt = null, s.length > 0) {
      var o = Lr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ss = null, Co = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Lu(c, u);
      s.length > 0 && /** @type {unknown} */
      Yt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Hl = this, Yi(r), Yi(a), Hl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Yt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, a, r) {
    t.f ^= Nn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Oa | mr)) !== 0, i = l && (o & Nn) !== 0, c = i || (o & oa) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Nn : (o & Os) !== 0 ? a.push(s) : xo(s) && ((o & Pa) !== 0 && this.#u.add(s), Ns(s));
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
  #b() {
    for (var t = this.#n; t !== null; ) {
      if (!t.is_fork) {
        for (const [a, [, r]] of this.current)
          if (t.current.has(a) && !r)
            return t;
      }
      t = t.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & Un) !== 0 && (r.f & (In | Ha)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Un) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ts | Pa) && !this.async_deriveds.has(l) && (this.#u.delete(l), An(l, In), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#v(), Yt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var a = 0; a < t.length; a += 1)
      Tu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & zr) === 0 && (this.current.set(t, [a, r]), ja?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Yt = this;
  }
  deactivate() {
    Yt = null, ja = null;
  }
  flush() {
    try {
      gl = !0, Yt = this, this.#m();
    } finally {
      Wi = 0, ql = null, Ss = null, Co = null, gl = !1, Yt = null, ja = null, is.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(eo);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let m = vl; m !== null; m = m.#t) {
      var t = m.id < this.id, a = [];
      for (const [h, [p, x]] of this.current) {
        if (m.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            m.current.get(h)[0]
          );
          if (t && p !== r)
            m.current.set(h, [p, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, p] of this.async_deriveds) {
          const x = m.async_deriveds.get(h);
          x && p.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...m.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        m.current.get(h)[1]
      );
      if (!(!m.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && m.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              m.unskip_effect(h, (p) => {
                (p.f & (Pa | Ts)) !== 0 ? m.schedule(p) : m.#h([p]);
              });
          m.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Ou(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([h, p]) => {
            const x = this.current.get(h);
            return x ? x[0] !== p[0] || x[1] !== p[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (ya | oa | Bo)) === 0 && hi(h, u, i) && ((h.f & (Ts | Pa)) !== 0 ? (An(h, In), m.schedule(h)) : m.#c.add(h));
          if (m.#s.length > 0 && !m.#d) {
            m.apply();
            for (var d of m.#s)
              m.#y(d, [], []);
            m.#s = [];
          }
          m.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, a) {
    if (this.#o += 1, t) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, a) {
    if (this.#o -= 1, t) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, Fa(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, a) {
    for (const r of t)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    t.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#r.add(t);
  }
  settled() {
    return (this.#i ??= vu()).promise;
  }
  static ensure() {
    if (Yt === null) {
      const t = Yt = new Lr();
      !gl && !io && Fa(() => {
        t.#e || t.flush();
      });
    }
    return Yt;
  }
  apply() {
    {
      ja = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (ql = t, t.b?.is_pending && (t.f & (Os | rl | gu)) !== 0 && (t.f & hs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ss !== null && a === Ut && (Qt === null || (Qt.f & Un) === 0))
        return;
      if ((r & (mr | Oa)) !== 0) {
        if ((r & Nn) === 0)
          return;
        a.f ^= Nn;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? vl = a : t.#t = a, a === null ? gs = t : a.#n = t, this.linked = !1;
    }
  }
}
function Xf(n) {
  var t = io;
  io = !0;
  try {
    for (var a; ; ) {
      if (Lf(), Yt === null)
        return (
          /** @type {T} */
          a
        );
      Yt.flush();
    }
  } finally {
    io = t;
  }
}
function Vf() {
  try {
    cf();
  } catch (n) {
    Ar(n, ql);
  }
}
let cr = null;
function Yi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (ya | oa)) === 0 && xo(r) && (cr = /* @__PURE__ */ new Set(), Ns(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Yu(r), cr?.size > 0)) {
        is.clear();
        for (const s of cr) {
          if ((s.f & (ya | oa)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            cr.has(l) && (cr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (ya | oa)) === 0 && Ns(c);
          }
        }
        cr.clear();
      }
    }
    cr = null;
  }
}
function Ou(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Un) !== 0 ? Ou(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Ts | Pa)) !== 0 && (o & In) === 0 && hi(s, t, r) && (An(s, In), vi(
        /** @type {Effect} */
        s
      ));
    }
}
function hi(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (jo.call(t, s))
        return !0;
      if ((s.f & Un) !== 0 && hi(
        /** @type {Derived} */
        s,
        t,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(n, !1), !1;
}
function vi(n) {
  Yt.schedule(n);
}
function Lu(n, t) {
  if (!((n.f & Oa) !== 0 && (n.f & Nn) !== 0)) {
    (n.f & In) !== 0 ? t.d.push(n) : (n.f & Ha) !== 0 && t.m.push(n), An(n, Nn);
    for (var a = n.first; a !== null; )
      Lu(a, t), a = a.next;
  }
}
function Cu(n) {
  An(n, Nn);
  for (var t = n.first; t !== null; )
    Cu(t), t = t.next;
}
let Wo = /* @__PURE__ */ new Set();
const is = /* @__PURE__ */ new Map();
let Nu = !1;
function fs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: yu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function Q(n, t) {
  const a = fs(n);
  return Gu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Jf(n, t = !1, a = !0) {
  const r = fs(n);
  return t || (r.equals = xu), r;
}
function _(n, t, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ba || (Qt.f & Bo) !== 0) && ku() && (Qt.f & (Un | Pa | Ts | Bo)) !== 0 && (Qa === null || !Qa.has(n)) && hf();
  let r = a ? Gt(t) : t;
  return Cs(n, r, Co);
}
function Cs(n, t, a = null) {
  if (!n.equals(t)) {
    is.set(n, br ? t : n.v);
    var r = Lr.ensure();
    if (r.capture(n, t), (n.f & Un) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & In) !== 0 && fi(s), ja === null && ui(s);
    }
    n.wv = Vu(), Iu(n, In, a), Ut !== null && (Ut.f & Nn) !== 0 && (Ut.f & (Oa | mr)) === 0 && (Ea === null ? ih([n]) : Ea.push(n)), !r.is_fork && Wo.size > 0 && !Nu && Zf();
  }
  return t;
}
function Zf() {
  Nu = !1;
  for (const n of Wo) {
    (n.f & Nn) !== 0 && An(n, Ha);
    let t;
    try {
      t = xo(n);
    } catch {
      t = !0;
    }
    t && Ns(n);
  }
  Wo.clear();
}
function gi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return _(n, a), r;
}
function co(n) {
  _(n, n.v + 1);
}
function Iu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & In) === 0;
      if (c && An(l, t), (i & Bo) !== 0)
        Wo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Un) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        ja?.delete(u), (i & ds) === 0 && (i & za && (Ut === null || (Ut.f & Ho) === 0) && (l.f |= ds), Iu(u, Ha, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Pa) !== 0 && cr !== null && cr.add(d), a !== null ? a.push(d) : vi(d);
      }
    }
}
function Gt(n) {
  if (typeof n != "object" || n === null || Or in n)
    return n;
  const t = ii(n);
  if (t !== hu && t !== Zd)
    return n;
  var a = /* @__PURE__ */ new Map(), r = nl(n), s = /* @__PURE__ */ Q(0), o = us, l = (i) => {
    if (us === o)
      return i();
    var c = Qt, u = us;
    La(null), Gi(o);
    var d = i();
    return La(c), Gi(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ Q(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && df();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var m = /* @__PURE__ */ Q(u.value);
          return a.set(c, m), m;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ Q(Cn));
            a.set(c, d), co(s);
          }
        } else
          _(u, Cn), co(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Or)
          return n;
        var d = a.get(c), m = c in i;
        if (d === void 0 && (!m || Pr(i, c)?.writable) && (d = l(() => {
          var p = Gt(m ? i[c] : Cn), x = /* @__PURE__ */ Q(p);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Cn ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var m = a.get(c), h = m?.v;
          if (m !== void 0 && h !== Cn)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Or)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Cn || Reflect.has(i, c);
        if (u !== void 0 || Ut !== null && (!d || Pr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Gt(i[c]) : Cn, p = /* @__PURE__ */ Q(h);
            return p;
          }), a.set(c, u));
          var m = e(u);
          if (m === Cn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var m = a.get(c), h = c in i;
        if (r && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          m.v; p += 1) {
            var x = a.get(p + "");
            x !== void 0 ? _(x, Cn) : p in i && (x = l(() => /* @__PURE__ */ Q(Cn)), a.set(p + "", x));
          }
        if (m === void 0)
          (!h || Pr(i, c)?.writable) && (m = l(() => /* @__PURE__ */ Q(void 0)), _(m, Gt(u)), a.set(c, m));
        else {
          h = m.v !== Cn;
          var b = l(() => Gt(u));
          _(m, b);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && _(k, S + 1);
          }
          co(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((m) => {
          var h = a.get(m);
          return h === void 0 || h.v !== Cn;
        });
        for (var [u, d] of a)
          d.v !== Cn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        ff();
      }
    }
  );
}
function Ui(n) {
  try {
    if (n !== null && typeof n == "object" && Or in n)
      return n[Or];
  } catch {
  }
  return n;
}
function Qf(n, t) {
  return Object.is(Ui(n), Ui(t));
}
var pn, Du, Fu, ju, Bu;
function $f() {
  if (pn === void 0) {
    pn = window, Du = document, Fu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    ju = Pr(t, "firstChild").get, Bu = Pr(t, "nextSibling").get, Bi(n) && (n[Fl] = void 0, n[mu] = null, n[jl] = void 0, n.__e = void 0), Bi(a) && (a[Bl] = void 0);
  }
}
function vr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function ur(n) {
  return (
    /** @type {TemplateNode | null} */
    ju.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function wo(n) {
  return (
    /** @type {TemplateNode | null} */
    Bu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ ur(n);
}
function Je(n, t = !1) {
  {
    var a = /* @__PURE__ */ ur(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ wo(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ wo(r);
  return r;
}
function eh(n) {
  n.textContent = "";
}
function Hu() {
  return !1;
}
function th(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function nh(n) {
  Ut === null && (Qt === null && lf(), of()), br && sf();
}
function ah(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function wr(n, t) {
  var a = Ut;
  a !== null && (a.f & oa) !== 0 && (n |= oa);
  var r = {
    ctx: Vn,
    deps: null,
    nodes: null,
    f: n | In | za,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  Yt?.register_created_effect(r);
  var s = r;
  if ((n & Os) !== 0)
    Ss !== null ? Ss.push(r) : Lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ns(r);
    } catch (l) {
      throw va(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Bs) === 0 && (s = s.first, (n & Pa) !== 0 && (n & _r) !== 0 && s !== null && (s.f |= _r));
  }
  if (s !== null && (s.parent = a, a !== null && ah(s, a), Qt !== null && (Qt.f & Un) !== 0 && (n & mr) === 0)) {
    var o = (
      /** @type {Derived} */
      Qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function pi() {
  return Qt !== null && !Ba;
}
function yo(n) {
  const t = wr(rl, null);
  return An(t, Nn), t.teardown = n, t;
}
function Pt(n) {
  nh();
  var t = (
    /** @type {Effect} */
    Ut.f
  ), a = !Qt && (t & Oa) !== 0 && Vn !== null && !Vn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Vn
    );
    (r.e ??= []).push(n);
  } else
    return qu(n);
}
function qu(n) {
  return wr(Os | ef, n);
}
function rh(n) {
  Lr.ensure();
  const t = wr(mr | Bs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? cs(t, () => {
      va(t), r(void 0);
    }) : (va(t), r(void 0));
  });
}
function Hs(n) {
  return wr(Os, n);
}
function sh(n) {
  return wr(Ts | Bs, n);
}
function sl(n, t = 0) {
  return wr(rl | t, n);
}
function L(n, t = [], a = [], r = []) {
  qf(r, t, a, (s) => {
    wr(rl, () => {
      n(...s.map(e));
    });
  });
}
function qs(n, t = 0) {
  var a = wr(Pa | t, n);
  return a;
}
function Aa(n) {
  return wr(Oa | Bs, n);
}
function Wu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = br, r = Qt;
    Ki(!0), La(null);
    try {
      t.call(null);
    } finally {
      Ki(a), La(r);
    }
  }
}
function mi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && er(() => {
      s.abort(_o);
    });
    var r = a.next;
    (a.f & mr) !== 0 ? a.parent = null : va(a, t), a = r;
  }
}
function oh(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Oa) === 0 && va(t), t = a;
  }
}
function va(n, t = !0) {
  var a = !1;
  (t || (n.f & $d) !== 0) && n.nodes !== null && n.nodes.end !== null && (lh(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Dl, mi(n, t && !a), ho(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Wu(n), n.f ^= Dl, n.f |= ya;
  var s = n.parent;
  s !== null && s.first !== null && Yu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function lh(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ wo(n);
    n.remove(), n = a;
  }
}
function Yu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function cs(n, t, a = !0) {
  var r = [];
  Uu(n, r, !0);
  var s = () => {
    a && va(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Uu(n, t, a) {
  if ((n.f & oa) === 0) {
    n.f ^= oa;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & mr) === 0) {
        var l = (s.f & _r) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Oa) !== 0 && (n.f & Pa) !== 0;
        Uu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Yo(n) {
  Ku(n, !0);
}
function Ku(n, t) {
  if ((n.f & oa) !== 0) {
    n.f ^= oa, (n.f & Nn) === 0 && (An(n, In), Lr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & _r) !== 0 || (a.f & Oa) !== 0;
      Ku(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function _i(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ wo(a);
      t.append(a), a = s;
    }
}
let No = !1, br = !1;
function Ki(n) {
  br = n;
}
let Qt = null, Ba = !1;
function La(n) {
  Qt = n;
}
let Ut = null;
function $a(n) {
  Ut = n;
}
let Qa = null;
function Gu(n) {
  Qt !== null && (Qa ??= /* @__PURE__ */ new Set()).add(n);
}
let fa = null, wa = 0, Ea = null;
function ih(n) {
  Ea = n;
}
let Xu = 1, ss = 0, us = ss;
function Gi(n) {
  us = n;
}
function Vu() {
  return ++Xu;
}
function xo(n) {
  var t = n.f;
  if ((t & In) !== 0)
    return !0;
  if (t & Un && (n.f &= ~ds), (t & Ha) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (xo(
        /** @type {Derived} */
        o
      ) && Pu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & za) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ja === null && An(n, Nn);
  }
  return !1;
}
function Ju(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Qa !== null && Qa.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Un) !== 0 ? Ju(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? An(o, In) : (o.f & Nn) !== 0 && An(o, Ha), vi(
        /** @type {Effect} */
        o
      ));
    }
}
function Zu(n) {
  var t = fa, a = wa, r = Ea, s = Qt, o = Qa, l = Vn, i = Ba, c = us, u = n.f;
  fa = /** @type {null | Value[]} */
  null, wa = 0, Ea = null, Qt = (u & (Oa | mr)) === 0 ? n : null, Qa = null, Ls(n.ctx), Ba = !1, us = ++ss, n.ac !== null && (er(() => {
    n.ac.abort(_o);
  }), n.ac = null);
  try {
    n.f |= Ho;
    var d = (
      /** @type {Function} */
      n.fn
    ), m = d();
    n.f |= hs;
    var h = n.deps, p = Yt?.is_fork;
    if (fa !== null) {
      var x;
      if (p || ho(n, wa), h !== null && wa > 0)
        for (h.length = wa + fa.length, x = 0; x < fa.length; x++)
          h[wa + x] = fa[x];
      else
        n.deps = h = fa;
      if (pi() && (n.f & za) !== 0)
        for (x = wa; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !p && h !== null && wa < h.length && (ho(n, wa), h.length = wa);
    if (ku() && Ea !== null && !Ba && h !== null && (n.f & (Un | Ha | In)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Ea.length; x++)
        Ju(
          Ea[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (ss++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = ss;
      if (t !== null)
        for (const b of t)
          b.rv = ss;
      Ea !== null && (r === null ? r = Ea : r.push(.../** @type {Source[]} */
      Ea));
    }
    return (n.f & zr) !== 0 && (n.f ^= zr), m;
  } catch (b) {
    return Mu(b);
  } finally {
    n.f ^= Ho, fa = t, wa = a, Ea = r, Qt = s, Qa = o, Ls(l), Ba = i, us = c;
  }
}
function ch(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Xd.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Un) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (fa === null || !jo.call(fa, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & za) !== 0 && (o.f ^= za, o.f &= ~ds), o.v !== Cn && ui(o), o.ac !== null && er(() => {
      o.ac.abort(_o), o.ac = null, An(o, In);
    }), Kf(o), ho(o, 0);
  }
}
function ho(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      ch(n, a[r]);
}
function Ns(n) {
  var t = n.f;
  if ((t & ya) === 0) {
    An(n, Nn);
    var a = Ut, r = No;
    Ut = n, No = (t & (Oa | mr)) === 0;
    try {
      (t & (Pa | gu)) !== 0 ? oh(n) : mi(n), Wu(n);
      var s = Zu(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Xu;
      var o;
    } finally {
      No = r, Ut = a;
    }
  }
}
async function Cr() {
  await Promise.resolve(), Xf();
}
function e(n) {
  var t = n.f, a = (t & Un) !== 0;
  if (Qt !== null && !Ba) {
    var r = Ut !== null && (Ut.f & ya) !== 0;
    if (!r && (Qa === null || !Qa.has(n))) {
      var s = Qt.deps;
      if ((Qt.f & Ho) !== 0)
        n.rv < ss && (n.rv = ss, fa === null && s !== null && s[wa] === n ? wa++ : fa === null ? fa = [n] : fa.push(n));
      else {
        Qt.deps ??= [], jo.call(Qt.deps, n) || Qt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Qt] : jo.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (br && is.has(n))
    return is.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (br) {
      var i = l.v;
      return ((l.f & Nn) === 0 && l.reactions !== null || $u(l)) && (i = fi(l)), is.set(l, i), i;
    }
    var c = (l.f & za) === 0 && !Ba && Qt !== null && (No || (Qt.f & za) !== 0), u = (l.f & hs) === 0;
    xo(l) && (c && (l.f |= za), Pu(l)), c && !u && (zu(l), Qu(l));
  }
  if (ja?.has(n))
    return ja.get(n);
  if ((n.f & zr) !== 0)
    throw n.v;
  return n.v;
}
function Qu(n) {
  if (n.f |= za, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Un) !== 0 && (t.f & za) === 0 && (zu(
        /** @type {Derived} */
        t
      ), Qu(
        /** @type {Derived} */
        t
      ));
}
function $u(n) {
  if (n.v === Cn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (is.has(t) || (t.f & Un) !== 0 && $u(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function bn(n) {
  var t = Ba;
  try {
    return Ba = !0, n();
  } finally {
    Ba = t;
  }
}
const uh = ["touchstart", "touchmove"];
function dh(n) {
  return uh.includes(n);
}
const to = Symbol("events"), ed = /* @__PURE__ */ new Set(), Wl = /* @__PURE__ */ new Set();
function td(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Yl.call(t, o), !o.cancelBubble)
      return er(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Fa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function fh(n, t, a, r = {}) {
  var s = td(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ct(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = td(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && yo(() => {
    t.removeEventListener(n, l, o);
  });
}
function Z(n, t, a) {
  (t[to] ??= {})[n] = a;
}
function Wt(n) {
  for (var t = 0; t < n.length; t++)
    ed.add(n[t]);
  for (var a of Wl)
    a(n);
}
let Xi = null;
function Yl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Xi = n;
  var l = 0, i = Xi === n && n[to];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[to] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Vd(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, m = Ut;
    La(null), $a(null);
    try {
      for (var h, p = []; o !== null && o !== t; ) {
        try {
          var x = o[to]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (b) {
          h ? p.push(b) : h = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of p)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      n[to] = t, delete n.currentTarget, La(d), $a(m);
    }
  }
}
const hh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function vh(n) {
  return (
    /** @type {string} */
    hh?.createHTML(n) ?? n
  );
}
function nd(n) {
  var t = th("template");
  return t.innerHTML = vh(n.replaceAll("<!>", "<!---->")), t.content;
}
function Is(n, t) {
  var a = (
    /** @type {Effect} */
    Ut
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & wu) !== 0, r = (t & Ef) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = nd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ur(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Fu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ur(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Is(i, c);
    } else
      Is(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function gh(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & wu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        nd(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ ur(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ ur(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ ur(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ ur(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ur(u)
      ), m = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Is(d, m);
    } else
      Is(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Jn(n, t) {
  return /* @__PURE__ */ gh(n, t, "svg");
}
function fn(n = "") {
  {
    var t = vr(n + "");
    return Is(t, t), t;
  }
}
function ha() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = vr();
  return n.append(t, a), Is(t, a), n;
}
function w(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Ul = !0;
function C(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Bl] ??= n.nodeValue) && (n[Bl] = a, n.nodeValue = `${a}`);
}
function ph(n, t) {
  return mh(n, t);
}
const Mo = /* @__PURE__ */ new Map();
function mh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  $f();
  var c = void 0, u = rh(() => {
    var d = a ?? t.appendChild(vr());
    Bf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        Ft({});
        var x = (
          /** @type {ComponentContext} */
          Vn
        );
        o && (x.c = o), s && (r.$$events = s), Ul = l, c = n(p, r) || {}, Ul = !0, jt();
      },
      i
    );
    var m = /* @__PURE__ */ new Set(), h = (p) => {
      for (var x = 0; x < p.length; x++) {
        var b = p[x];
        if (!m.has(b)) {
          m.add(b);
          var g = dh(b);
          for (const A of [t, document]) {
            var k = Mo.get(A);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Mo.set(A, k));
            var S = k.get(b);
            S === void 0 ? (A.addEventListener(b, Yl, { passive: g }), k.set(b, 1)) : k.set(b, S + 1);
          }
        }
      }
    };
    return h(al(ed)), Wl.add(h), () => {
      for (var p of m)
        for (const g of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            Mo.get(g)
          ), b = (
            /** @type {number} */
            x.get(p)
          );
          --b == 0 ? (g.removeEventListener(p, Yl), x.delete(p), x.size === 0 && Mo.delete(g)) : x.set(p, b);
        }
      Wl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return _h.set(c, u), c;
}
let _h = /* @__PURE__ */ new WeakMap();
class ol {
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
  #n = /* @__PURE__ */ new Map();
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
  #r = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, a = !0) {
    this.anchor = t, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var a = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#n.get(a);
      if (r)
        Yo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Yo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (va(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            _i(l, u), u.append(vr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            va(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), cs(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (va(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Yt
    ), s = Hu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = vr();
        o.append(l), this.#t.set(t, {
          effect: Aa(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Aa(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [i, c] of this.#n)
        i === t ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function K(n, t, a = !1) {
  var r = new ol(n), s = a ? _r : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  qs(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const bh = Symbol("NaN");
function vo(n, t, a) {
  var r = new ol(n);
  qs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    bh), r.ensure(s, a);
  });
}
function Da(n, t) {
  return t;
}
function wh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let m = t[i];
    cs(
      m,
      () => {
        if (o) {
          if (o.pending.delete(m), o.done.add(m), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Kl(n, al(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = r.length === 0 && a !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      eh(d), d.append(u), n.items.clear();
    }
    Kl(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Kl(n, t, a = !0) {
  var r;
  if (n.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of n.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          n.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (r?.has(o)) {
      o.f |= Za;
      const l = document.createDocumentFragment();
      _i(o, l);
    } else
      va(t[s], a);
  }
}
var Vi;
function Et(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & bu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(vr());
  }
  var d = null, m = /* @__PURE__ */ bo(() => {
    var A = a();
    return (
      /** @type {V[]} */
      nl(A) ? A : A == null ? [] : al(A)
    );
  }), h, p = /* @__PURE__ */ new Map(), x = !0;
  function b(A) {
    (S.effect.f & ya) === 0 && (S.pending.delete(A), S.fallback = d, yh(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Za) === 0 ? Yo(d) : (d.f ^= Za, no(d, null, l)) : cs(d, () => {
      d = null;
    })));
  }
  function g(A) {
    S.pending.delete(A);
  }
  var k = qs(() => {
    h = /** @type {V[]} */
    e(m);
    for (var A = h.length, z = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Yt
    ), T = Hu(), P = 0; P < A; P += 1) {
      var j = h[P], D = r(j, P), O = x ? null : i.get(D);
      O ? (O.v && Cs(O.v, j), O.i && Cs(O.i, P), T && I.unskip_effect(O.e)) : (O = xh(
        i,
        x ? l : Vi ??= vr(),
        j,
        D,
        P,
        s,
        t,
        a
      ), x || (O.e.f |= Za), i.set(D, O)), z.add(D);
    }
    if (A === 0 && o && !d && (x ? d = Aa(() => o(l)) : (d = Aa(() => o(Vi ??= vr())), d.f |= Za)), A > z.size && rf(), !x)
      if (p.set(I, z), T) {
        for (const [N, B] of i)
          z.has(N) || I.skip_effect(B.e);
        I.oncommit(b), I.ondiscard(g);
      } else
        b(I);
    e(m);
  }), S = { effect: k, items: i, pending: p, outrogroups: null, fallback: d };
  x = !1;
}
function Zs(n) {
  for (; n !== null && (n.f & Oa) === 0; )
    n = n.next;
  return n;
}
function yh(n, t, a, r, s) {
  var o = (r & mf) !== 0, l = t.length, i = n.items, c = Zs(n.effect.first), u, d = null, m, h = [], p = [], x, b, g, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], b = s(x, k), g = /** @type {EachItem} */
      i.get(b).e, (g.f & Za) === 0 && (g.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(g));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], b = s(x, k), g = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const O of n.outrogroups)
        O.pending.delete(g), O.done.delete(g);
    if ((g.f & oa) !== 0 && (Yo(g), o && (g.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Za) !== 0)
      if (g.f ^= Za, g === c)
        no(g, null, a);
      else {
        var S = d ? d.next : c;
        g === n.effect.last && (n.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Mr(n, d, g), Mr(n, g, S), no(g, S, a), d = g, h = [], p = [], c = Zs(d.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (h.length < p.length) {
          var A = p[0], z;
          d = A.prev;
          var I = h[0], T = h[h.length - 1];
          for (z = 0; z < h.length; z += 1)
            no(h[z], A, a);
          for (z = 0; z < p.length; z += 1)
            u.delete(p[z]);
          Mr(n, I.prev, T.next), Mr(n, d, I), Mr(n, T, A), c = A, d = T, k -= 1, h = [], p = [];
        } else
          u.delete(g), no(g, c, a), Mr(n, g.prev, g.next), Mr(n, g, d === null ? n.effect.first : d.next), Mr(n, d, g), d = g;
        continue;
      }
      for (h = [], p = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Zs(c.next);
      if (c === null)
        continue;
    }
    (g.f & Za) === 0 && h.push(g), d = g, c = Zs(g.next);
  }
  if (n.outrogroups !== null) {
    for (const O of n.outrogroups)
      O.pending.size === 0 && (Kl(n, al(O.done)), n.outrogroups?.delete(O));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (g of u)
        (g.f & oa) === 0 && P.push(g);
    for (; c !== null; )
      (c.f & oa) === 0 && c !== n.fallback && P.push(c), c = Zs(c.next);
    var j = P.length;
    if (j > 0) {
      var D = (r & bu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < j; k += 1)
          P[k].nodes?.a?.measure();
        for (k = 0; k < j; k += 1)
          P[k].nodes?.a?.fix();
      }
      wh(n, P, D);
    }
  }
  o && Fa(() => {
    if (m !== void 0)
      for (g of m)
        g.nodes?.a?.apply();
  });
}
function xh(n, t, a, r, s, o, l, i) {
  var c = (l & gf) !== 0 ? (l & _f) === 0 ? /* @__PURE__ */ Jf(a, !1, !1) : fs(a) : null, u = (l & pf) !== 0 ? fs(s) : null;
  return {
    v: c,
    i: u,
    e: Aa(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function no(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Za) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Mr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function ko(n, t, ...a) {
  var r = new ol(n);
  qs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, _r);
}
function kh(n, t, a) {
  var r = new ol(n);
  qs(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, _r);
}
const Sh = () => performance.now(), dr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Sh(),
  tasks: /* @__PURE__ */ new Set()
};
function ad() {
  const n = dr.now();
  dr.tasks.forEach((t) => {
    t.c(n) || (dr.tasks.delete(t), t.f());
  }), dr.tasks.size !== 0 && dr.tick(ad);
}
function Mh(n) {
  let t;
  return dr.tasks.size === 0 && dr.tick(ad), {
    promise: new Promise((a) => {
      dr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      dr.tasks.delete(t);
    }
  };
}
function Eo(n, t) {
  er(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Eh(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Ji(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Eh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Th = (n) => n;
function Ah(n, t, a) {
  var r = (
    /** @type {Effect} */
    Ut
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: n,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, a?.());
        i = Uo(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            i?.abort(), i = void 0;
          }
        );
      }
    },
    fix() {
      if (!n.getAnimations().length) {
        var { position: u, width: d, height: m } = getComputedStyle(n);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = m;
          var p = n.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var x = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
            h.transform = h.transform ? `${h.transform} ${x}` : x;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          n.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = n;
}
function xa(n, t, a, r) {
  var s = (n & kf) !== 0, o = (n & Sf) !== 0, l = s && o, i = (n & Mf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, m = t.style.overflow, h, p;
  function x() {
    return er(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || h?.abort(), h = Uo(
        t,
        x(),
        p,
        1,
        () => {
          Eo(t, "introstart");
        },
        () => {
          Eo(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = m;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, p = Uo(
        t,
        x(),
        h,
        0,
        () => {
          Eo(t, "outrostart");
        },
        () => {
          Eo(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      h?.abort(), p?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ut
  );
  if ((g.nodes.t ??= []).push(b), s && Ul) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & _r) !== 0; )
        for (; (S = S.parent) && (S.f & Pa) === 0; )
          ;
      k = !S || (S.f & hs) !== 0;
    }
    k && Hs(() => {
      bn(() => b.in());
    });
  }
}
function Uo(n, t, a, r, s, o) {
  var l = r === 1;
  if (ks(t)) {
    var i, c = !1;
    return Fa(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Uo(n, k, a, r, s, o);
      }
    }), {
      abort: () => {
        c = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: $t,
      deactivate: $t,
      reset: $t,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: m, easing: h = Th } = t;
  var p = [];
  if (l && a === void 0 && (m && m(0, 1), d)) {
    var x = Ji(d(0, 1));
    p.push(x, x);
  }
  var b = () => 1 - r, g = n.animate(p, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - k, A = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), z = [];
    if (A > 0) {
      var I = !1;
      if (d)
        for (var T = Math.ceil(A / 16.666666666666668), P = 0; P <= T; P += 1) {
          var j = k + S * h(P / T), D = Ji(d(j, 1 - j));
          z.push(D), I ||= D.overflow === "hidden";
        }
      I && (n.style.overflow = "hidden"), b = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return k + S * h(O / A);
      }, m && Mh(() => {
        if (g.playState !== "running") return !1;
        var O = b();
        return m(O, 1 - O), !0;
      });
    }
    g = n.animate(z, { duration: A, fill: "forwards" }), g.onfinish = () => {
      b = () => r, m?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = $t);
    },
    deactivate: () => {
      o = $t;
    },
    reset: () => {
      r === 0 && m?.(1, 0);
    },
    t: () => b()
  };
}
function Rn(n, t, a) {
  Hs(() => {
    var r = bn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function rd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = rd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Rh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = rd(n)) && (r && (r += " "), r += t);
  return r;
}
function ll(n) {
  return typeof n == "object" ? Rh(n) : n ?? "";
}
const Zi = [...` 	
\r\f \v\uFEFF`];
function Ph(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Zi.includes(r[l - 1])) && (i === r.length || Zi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Qi(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function zh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Qi(r)), s && (a += Qi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ke(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Fl]
  );
  if (l !== a || l === void 0) {
    var i = Ph(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Fl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function pl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Xt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[jl]
  );
  if (s !== t) {
    var o = zh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[jl] = t;
  } else r && (Array.isArray(r) ? (pl(n, a?.[0], r[0]), pl(n, a?.[1], r[1], "important")) : pl(n, a, r));
  return r;
}
function ao(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!nl(t))
      return Rf();
    for (var r of n.options)
      r.selected = t.includes($i(r));
    return;
  }
  for (r of n.options) {
    var s = $i(r);
    if (Qf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function To(n) {
  var t = new MutationObserver(() => {
    "__value" in n && ao(n, n.__value);
  });
  t.observe(n, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), yo(() => {
    t.disconnect();
  });
}
function $i(n) {
  return "__value" in n ? n.__value : n.value;
}
const Oh = Symbol("is custom element"), Lh = Symbol("is html"), Ch = nf ? "progress" : "PROGRESS";
function fr(n, t) {
  var a = bi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Ch) || (n.value = t ?? "");
}
function Nh(n, t) {
  var a = bi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = bi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[tf] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Ih(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function bi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[mu] ??= {
      [Oh]: n.nodeName.includes("-"),
      [Lh]: n.namespaceURI === Tf
    }
  );
}
var ec = /* @__PURE__ */ new Map();
function Ih(n) {
  var t = n.getAttribute("is") || n.nodeName, a = ec.get(t);
  if (a) return a;
  ec.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Jd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = ii(s);
  }
  return a;
}
function go(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Ff(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = ml(n) ? _l(o) : o, a(o), Yt !== null && r.add(Yt), await Cr(), o !== (o = t())) {
      var l = n.selectionStart, i = n.selectionEnd, c = n.value.length;
      if (n.value = o ?? "", i !== null) {
        var u = n.value.length;
        l === i && i === c && u > c ? (n.selectionStart = u, n.selectionEnd = u) : (n.selectionStart = l, n.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  bn(t) == null && n.value && (a(ml(n) ? _l(n.value) : n.value), Yt !== null && r.add(Yt)), sl(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Yt
      );
      if (r.has(o))
        return;
    }
    ml(n) && s === _l(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function ml(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function _l(n) {
  return n === "" ? null : +n;
}
class wi {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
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
  observe(t, a) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(t, r), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(a), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var a of t) {
          wi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Dh = /* @__PURE__ */ new wi({
  box: "border-box"
});
function Nr(n, t, a) {
  var r = Dh.observe(n, () => a(n[t]));
  Hs(() => (bn(() => a(n[t])), r));
}
function bl(n, t) {
  return n === t || n?.[Or] === t;
}
function Kn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Vn.r
  ), o = (
    /** @type {Effect} */
    Ut
  );
  return Hs(() => {
    var l, i;
    return sl(() => {
      l = i, i = [], bn(() => {
        bl(a(...i), n) || (t(n, ...i), l && bl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Dl; )
        c = c.parent;
      const u = () => {
        i && bl(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function Fh(n, t, a = t) {
  var r = n === "x", s = () => er(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  sl(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Hs(s), yo(() => {
    removeEventListener("scroll", s);
  });
}
function sd(n, t) {
  Df(window, ["resize"], () => er(() => t(window[n])));
}
const jh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ks(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      ks(s) && (s = s());
      const o = Pr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ks(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Pr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Or || t === pu) return !1;
    for (let a of n.props)
      if (ks(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (ks(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Bh(...n) {
  return new Proxy({ props: n }, jh);
}
function se(n, t, a, r) {
  var s = !0, o = (a & yf) !== 0, l = (a & xf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ fo(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? bn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let m;
  if (o) {
    var h = Or in n || pu in n;
    m = Pr(n, t)?.set ?? (h && t in n ? (z) => n[t] = z : void 0);
  }
  var p, x = !1;
  o ? [p, x] = Nf(() => (
    /** @type {V} */
    n[t]
  )) : p = /** @type {V} */
  n[t], p === void 0 && r !== void 0 && (p = d(), m && (uf(), m(p)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (c = !0, z);
  }, (a & wf) === 0)
    return b;
  if (m) {
    var g = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, I) {
        return arguments.length > 0 ? ((!I || g || x) && m(I ? b() : z), z) : b();
      })
    );
  }
  var k = !1, S = ((a & bf) !== 0 ? fo : bo)(() => (k = !1, b()));
  o && e(S);
  var A = (
    /** @type {Effect} */
    Ut
  );
  return (
    /** @type {() => V} */
    (function(z, I) {
      if (arguments.length > 0) {
        const T = I ? e(S) : o ? Gt(z) : z;
        return _(S, T), k = !0, i !== void 0 && (i = T), z;
      }
      return br && k || (A.f & ya) !== 0 ? S.v : e(S);
    })
  );
}
function wn(n) {
  Vn === null && _u(), Pt(() => {
    const t = bn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Hh(n) {
  Vn === null && _u(), wn(() => () => bn(n));
}
const qh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(qh);
const Wh = "X-Keep", Yh = "X-Stay", il = 1 / 0, Ko = (n) => n === il ? "full" : String(n), od = (n) => n === "full" ? il : Number(n), Uh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Kh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Gh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Xh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: il, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Vh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const As = [768, 1536], ld = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, ro = globalThis.document?.documentElement.dataset.hosted === "out", yi = /* @__PURE__ */ new Set();
function Jh(n = []) {
  for (const t of n) yi.add(t);
}
const xi = (n, t) => `/${n}/${t}.webp${yi.has(t) ? "?hidden" : ""}`, Ms = (n, t = gn) => t ? `/p/384/${n}` : xi("t", n), tc = (n, t = gn) => t ? `/p/160/${n}` : xi("t", n), es = (n) => As.find((t) => n * ld <= t) ?? As[As.length - 1], Go = (n, t = 1 / 0, a = gn) => a ? `/p/${es(t)}/${n}` : xi(es(t) === As[0] ? "m" : "d", n), id = As[As.length - 1], Zh = (n) => n * ld > id, Qh = (n, t = gn) => t ? `/p/full/${n}` : `/x/${n}.avif${yi.has(n) ? "?hidden" : ""}`;
function $h(n) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(n))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(r, String(o));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
const Gl = (n, t = {}) => n + $h(t);
async function _a(n, t = {}) {
  const a = await fetch(Gl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Jh(r.hidden), r;
}
async function ba(n, t) {
  const a = await fetch(n, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${n} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function nc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Jt = {
  // --- reads
  photos: (n) => _a("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => _a("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => _a("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => _a("/api/triage/counts", { ...nc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => _a("/api/triage/files"),
  screen: (n, t = {}) => _a("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => _a("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => _a("/api/triage/page", { ...nc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => _a("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ba("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ba("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ba("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ba("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => _a("/api/people"),
  faces: (n) => _a("/api/people/faces", n),
  name: (n) => ba("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => ba("/api/people/in", { photos: n }),
  notIn: (n, t) => ba("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => ba("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => _a("/api/out", n),
  hide: (n, t) => ba("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ba("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => ba("/api/take-out", { photos: n, out: t }),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Yh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => ba("/api/reveal", { id: n }),
  revealOrigin: (n) => ba("/api/reveal", { origin: n }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const n = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await n.json().catch(() => ({}));
    if (n.status !== 202 && n.status !== 409)
      throw new Error(`/api/triage/rebuild ${n.status}`);
    return t;
  },
  rebuildStatus: () => _a("/api/triage/rebuild")
};
function ev() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function cd(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const ac = ["B", "KB", "MB", "GB", "TB"];
function ea(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < ac.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ac[a]}`;
}
function pt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [tv, nv] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function gr(n, t = "long") {
  return (t === "long" ? tv : nv).format(cl(n));
}
const av = new Intl.DateTimeFormat(void 0, { month: "long" }), ki = new Intl.DateTimeFormat(void 0, { month: "short" }), rv = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), ud = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function cl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function sv(n) {
  return n ? { name: ki.format(cl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function ov(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = cl(n);
  return {
    month: ki.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: ud.format(a)
  };
}
function lv(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = cl(n), s = n.slice(0, 4), o = rv.format(r), l = ud.format(r);
  return t && a >= 164 ? [[(a >= 202 ? av : ki).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Si = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], dd = "photos.days";
function iv() {
  const n = localStorage.getItem(dd);
  return Si.some(({ value: t }) => t === n) ? n : "above";
}
function cv(n) {
  return localStorage.setItem(dd, n), n;
}
async function lr(n, t) {
  let a;
  try {
    a = await fetch(`/api/import${n}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const rc = 2e3, Ta = {
  status: () => lr(""),
  drives: () => lr("/drives"),
  shots: () => lr("/shots"),
  pick: () => lr("/pick", {}),
  scan: (n) => lr("/scan", n === void 0 ? {} : { source: n }),
  add: () => lr("/add", {}),
  stop: () => lr("/stop", {}),
  drop: () => lr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += rc)
      await lr("/choose", { [n]: t.slice(a, a + rc) });
  }
}, Xl = (n) => `/api/import/t/${n.s}.webp`, uv = (n) => `/api/import/p/${n.s}.webp`, dv = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Xo = (n) => dv[n.hint], fd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Vl = (n) => n ? gr(n) : "No reliable date";
function fv(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function ul(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Jl = (n, t, a = t + "s") => `${pt(n)} ${n === 1 ? t : a}`, Zl = (n, t) => [n && Jl(n, "photo"), t && Jl(t, "video")].filter(Boolean).join(" and "), Ql = "http://www.w3.org/2000/svg", ts = {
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
}, hr = {
  ...ts,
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
}, hv = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: hr },
  { dark: "control", light: "controlLight", base: hr },
  { dark: "ink", light: "inkLight", base: hr },
  { dark: "tally", light: "tallyLight", base: hr },
  { dark: "tallyInk", light: "tallyInkLight", base: hr }
], $l = /* @__PURE__ */ new Set();
let Ra = { ...hr };
function vv() {
  return Ra;
}
function wl(n) {
  Ra = mv(n), Mi();
  for (const t of $l) t(Ra);
  return Ra;
}
function gv(n) {
  return $l.add(n), () => $l.delete(n);
}
function so(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function pv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Wn(so(n.r, t.r), 0, 255),
    g: Wn(so(n.g, t.g), 0, 255),
    b: Wn(so(n.b, t.b), 0, 255),
    a: Wn(so(n.a, t.a), 0, 1)
  };
}
function mv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(hr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = pv(t[r], s) : a[r] = so(t[r], s);
  return a;
}
function Ma({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function sc(n, t) {
  const a = 0.4 + Wn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Wn(t, 0, 100) / 100) };
}
function oc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Wn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Wn(o ** (0.1 + Wn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const _v = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function bv(n, t, a) {
  const r = Wn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const x = p / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const m = [], h = (p, x, b, g) => {
    let k = Math.atan2(p, -x);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(g, b);
    S < 0 && (S += Math.PI * 2);
    const A = Tn(oc(S, a), 3);
    m.push(`rgba(255, 255, 255, ${A}) ${Tn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [p, x, b] of _v)
    for (let g = 0; g <= u; g++) {
      const [k, S] = d[b ? u - g : g];
      h(p * (i + k), x * (c + S), p * k ** (r - 1), -x * S ** (r - 1));
    }
  return m.push(`rgba(255, 255, 255, ${Tn(oc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function Mi() {
  const n = Ra, t = document.documentElement.style, a = sc(n.refFresnelRange, n.refFresnelHardness), r = sc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Tn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Tn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ma(n.tint)), t.setProperty("--glass-tint-light", Ma(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ma(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ma(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ma(n.control)), t.setProperty("--glass-ctl-light", Ma(n.controlLight)), t.setProperty("--glass-text-dark", Ma(n.ink)), t.setProperty("--glass-text-light", Ma(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ma(n.tally)), t.setProperty("--glass-tint-tally-light", Ma(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ma(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ma(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Tn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Tn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Tn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Tn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Tn(n.shadowX)}px ${Tn(-n.shadowY)}px ${Tn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Tn(Wn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Tn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Tn(Math.log2(Wn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(Wn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Tn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
}
function Wn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function wv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const yv = 0.75;
function xv(n, t, a) {
  const r = n / 2, s = t / 2, o = Wn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, p) => wv(h - r, p - s, r, s, l, o), d = 256, m = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const p = 1 - h / d, x = Math.asin(Wn(p * p, 0, 1)), b = Math.asin(Wn(Math.sin(x) / c, 0, 1));
    m[h] = Math.tan(x - b) * i;
  }
  return (h, p) => {
    const x = Math.max(-u(h, p), yv);
    if (x >= i) return null;
    const b = m[Math.round(x / i * d)];
    if (b === 0) return null;
    const g = 0.75, k = u(h + g, p) - u(h - g, p), S = u(h, p + g) - u(h, p - g), A = Math.hypot(k, S);
    if (A === 0) return null;
    const z = -b / A;
    return { dx: k * z, dy: S * z };
  };
}
function kv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, m = new Float32Array(d), h = new Float32Array(d);
  let p = 0;
  for (let b = 0; b < o; b++)
    for (let g = 0; g < s; g++) {
      const k = r((g + 0.5) / a, (b + 0.5) / a);
      if (!k) continue;
      const S = b * s + g;
      m[S] = k.dx, h[S] = k.dy;
      const A = Math.hypot(k.dx, k.dy);
      A > p && (p = A);
    }
  const x = p > 0 ? 127 / p : 0;
  for (let b = 0; b < d; b++) {
    const g = b * 4;
    u[g] = 128 + Wn(Math.round(m[b] * x), -127, 127), u[g + 1] = 128 + Wn(Math.round(h[b] * x), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const yl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function xl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Tn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Sv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ps = null, Mv = 0;
function Ev() {
  if (ps) return ps;
  const n = document.createElementNS(Ql, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), ps = document.createElementNS(Ql, "defs"), n.appendChild(ps), document.body.appendChild(n), ps.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Sv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ps;
}
function Pn(n) {
  const t = `glass-refract-${++Mv}`, a = document.createElementNS(Ql, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Ev().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const m = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Ra.blurEdge ? "" : d), n.style.setProperty("--glass-post", Ra.blurEdge ? d : "");
  }
  function p() {
    const I = getComputedStyle(n), T = I.borderTopLeftRadius, P = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...Ra,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Ra.shapeRadius,
      shapeRoundness: P ? 2 ** P : Ra.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", bv(r, s, p()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = p(), T = kv(r, s, o, xv(r, s, I)), P = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + xl(T.scale * (1 + P), yl[0], "r") + xl(T.scale, yl[1], "g") + xl(T.scale * (1 - P), yl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const j = getComputedStyle(n).backdropFilter.includes("url(");
    j || (d = "", h()), n.classList.toggle("bends", j), u = c.map((D) => Ra[D]).join(" ");
  }
  function g() {
    m || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const k = new ResizeObserver(([I]) => {
    const T = I.borderBoxSize?.[0], P = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, x(), g());
  });
  k.observe(n);
  let S = null;
  function A() {
    S?.removeEventListener("change", A), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", A), g();
  }
  A();
  const z = gv(() => {
    x(), c.map((I) => Ra[I]).join(" ") !== u ? g() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), k.disconnect(), S.removeEventListener("change", A), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var Tv = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Av = /* @__PURE__ */ M("<section><!> <!></section>");
function Ei(n, t) {
  let a = se(t, "title", 3, ""), r = se(t, "middle", 3, !1);
  var s = Av();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Tv(), m = f(d);
      L(() => C(m, a())), w(u, d);
    };
    K(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  ko(c, () => t.children), Rn(s, (u) => Pn?.(u)), L(() => o = Ke(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), w(n, s);
}
var Rv = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Pv = /* @__PURE__ */ Jn('<path d="m15 25 6.5 6.5L34 18"></path>'), zv = /* @__PURE__ */ Jn('<path d="M24 14v13M24 33.5v.1"></path>'), Ov = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Lv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Cv = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Nv = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Iv = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Dv = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Fv = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function jv(n, t) {
  Ft(t, !0);
  const a = (i) => {
    var c = Rv(), u = f(c);
    L(
      (d) => {
        ve(c, "title", t.batch.source), C(u, d);
      },
      [() => ul(t.batch.source)]
    ), w(i, c);
  }, r = /* @__PURE__ */ W(() => t.batch.summary), s = /* @__PURE__ */ W(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ W(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ W(() => [
    [
      "Added",
      Zl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && ea(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && pt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && pt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && pt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && pt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && pt(e(s))
    ]
  ].filter((i) => i[1]));
  Ei(n, {
    middle: !0,
    children: (i, c) => {
      var u = Fv(), d = Je(u);
      let m;
      var h = v(f(d));
      {
        var p = (j) => {
          var D = Pv();
          w(j, D);
        }, x = (j) => {
          var D = zv();
          w(j, D);
        };
        K(h, (j) => {
          e(r).complete ? j(p) : j(x, -1);
        });
      }
      var b = v(d, 2);
      {
        var g = (j) => {
          var D = Ov(), O = v(Je(D), 2), N = v(f(O));
          a(N), w(j, D);
        }, k = (j) => {
          var D = Lv(), O = v(Je(D), 2), N = f(O);
          a(N), w(j, D);
        }, S = (j) => {
          var D = Iv(), O = v(Je(D), 2), N = f(O), B = v(N);
          a(B);
          var U = v(B), q = v(O, 2), ne = f(q);
          Et(ne, 17, () => e(r).problems, (re) => re.name + re.why, (re, ye) => {
            var H = Cv(), G = f(H), $ = f(G), J = v(G, 2), he = f(J);
            L(() => {
              C($, e(ye).name), C(he, e(ye).why);
            }), w(re, H);
          });
          var le = v(ne, 2);
          {
            var X = (re) => {
              var ye = Nv(), H = f(ye);
              L((G) => C(H, `and ${G ?? ""} more`), [
                () => pt(e(r).problem_count - e(r).problems.length)
              ]), w(re, ye);
            };
            K(le, (re) => {
              e(r).problem_count > e(r).problems.length && re(X);
            });
          }
          L(
            (re) => {
              C(N, `${re ?? ""} in `), C(U, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Jl(e(r).problem_count, "file")]
          ), w(j, D);
        };
        K(b, (j) => {
          e(r).complete ? j(g) : e(r).checked ? j(S, -1) : j(k, 1);
        });
      }
      var A = v(b, 2);
      Et(A, 21, () => e(l), ([j, D]) => j, (j, D) => {
        var O = /* @__PURE__ */ W(() => ls(e(D), 2));
        let N = () => e(O)[0], B = () => e(O)[1];
        var U = Dv(), q = f(U), ne = f(q), le = v(q), X = f(le);
        L(() => {
          C(ne, N()), C(X, B());
        }), w(j, U);
      });
      var z = v(A, 2), I = f(z), T = v(I, 2), P = f(T);
      L(() => {
        m = Ke(d, 0, "mark svelte-7wjaef", null, m, { bad: !e(r).complete }), C(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), Z("click", I, function(...j) {
        t.onread?.apply(this, j);
      }), Z("click", T, () => {
        t.onread(), location.assign("/");
      }), w(i, u);
    },
    $$slots: { default: !0 }
  }), jt();
}
Wt(["click"]);
const zn = (
  /** @type {any} */
  globalThis.photosApp ?? null
), ns = [];
zn && addEventListener("photosback", () => {
  const n = ns.pop();
  zn.over(ns.length), n?.();
});
function Bv(n) {
  const t = () => n();
  return ns.push(t), zn.over(ns.length), () => {
    const a = ns.indexOf(t);
    a < 0 || (ns.splice(a, 1), zn.over(ns.length));
  };
}
function po(n) {
  if (zn) return Bv(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Hv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function dl(n) {
  const t = (
    /** @type {HTMLElement} */
    n.target
  ), a = (
    /** @type {HTMLElement} */
    n.currentTarget
  );
  if (t instanceof HTMLInputElement && n.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = Qs(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Hv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = Qs(d)[Qs(d).indexOf(t) + u];
    else if (d) {
      const m = Qs(d);
      i = o[o.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const m = [...a.querySelectorAll("[data-col]")], h = m[m.indexOf(s) + u], p = h ? Qs(h) : [];
      i = p.find((x) => x.dataset.current === "true") ?? p[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Qs(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Vo(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Ds(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var qv = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Wv = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ti(n, t) {
  Ft(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Q(null), o = /* @__PURE__ */ Q(0), l = /* @__PURE__ */ Q(0);
  Pt(() => {
    _(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), wn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), wn(() => po(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Wv();
  Ct("pointerdown", pn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ct("scroll", pn, () => r()()), Ct("blur", pn, () => r()()), Ct("keydown", pn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  Et(c, 21, a, (d) => d.label, (d, m) => {
    var h = qv(), p = f(h), x = f(p);
    L(() => C(x, e(m).label)), Z("click", h, () => i(e(m))), w(d, h);
  }), Kn(c, (d) => _(s, d), () => e(s)), Rn(c, (d) => Pn?.(d)), L(() => u = Xt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    dl?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), xa(1, c, () => Vo, () => ({ duration: 140 })), xa(2, c, () => Vo, () => ({ duration: 90 })), w(n, c), jt();
}
Wt(["keydown", "contextmenu", "click"]);
var Yv = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), Uv = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function kl(n, t) {
  Ft(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ Q(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Uv(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  ko(u, () => t.children);
  var d = v(u, 2), m = f(d);
  {
    var h = (g) => {
      var k = Yv(), S = f(k);
      L(() => C(S, a())), Z("click", k, function(...A) {
        t.onno?.apply(this, A);
      }), w(g, k);
    };
    K(m, (g) => {
      a() && g(h);
    });
  }
  var p = v(m, 2);
  let x;
  var b = f(p);
  Rn(o, (g) => Pn?.(g)), Kn(o, (g) => _(s, g), () => e(s)), L(() => {
    ve(o, "aria-label", t.title), C(c, t.title), x = Ke(p, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), C(b, t.yes);
  }), Ct("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), Z("click", o, (g) => g.target === e(s) && t.onno()), Z("keydown", o, (g) => g.stopPropagation()), Z("click", p, function(...g) {
    t.onyes?.apply(this, g);
  }), w(n, o), jt();
}
Wt(["click", "keydown"]);
const Jr = 236, Kv = 300, Es = 6, Io = 8, ei = 12, Gv = 42, lc = 58, hd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function vd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: fd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Xv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = ic(a, s, r, t)), s = [];
  }, l = vd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((m) => m.index ?? []));
    a.push({ day: i, top: r, height: lc, indices: u }), r += lc;
    for (const d of c) {
      const m = { unit: d, items: d.items, first: !0, last: !0 };
      if (Zr([m], t) < Jr * 0.8) {
        o();
        const x = [[]];
        for (const g of d.items)
          Zr([{ unit: d, items: x.at(-1) }], t) <= Jr && x.push([]), x.at(-1).push(g);
        const b = Zr([{ unit: d, items: x[0] }], t);
        x.forEach((g, k) => {
          const S = k === x.length - 1;
          r = ic(a, [{ unit: d, items: g, first: !k, last: S }], r, t, b);
        });
        continue;
      }
      const h = Zr(s, t), p = Zr([...s, m], t);
      s.length && p < Jr && Jr / p > h / Jr && o(), s.push(m), Zr(s, t) <= Jr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Rs = (n) => n.unit.items.length > 1;
function gd(n, t) {
  return Rs(n) || Rs(t) ? ei : Es;
}
function Zr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Es * (s.items.length - 1) + (Rs(s) ? Io * 2 : 0), o && (a -= gd(n[o - 1], s));
    for (const l of s.items) r += hd(l);
  }), r ? a / r : 1 / 0;
}
function ic(n, t, a, r, s = 0) {
  const o = Zr(t, r), l = s ? Math.min(o, s) : o <= Kv ? o : Jr, i = Math.round(l), c = t.some(Rs), { first: u, last: d } = t[0], m = c && u ? Gv : 0, h = d ? Io : Es;
  c && n.at(-1)?.panels?.length === 0 && (a += ei - Es);
  const p = [], x = [];
  let b = 0;
  t.forEach((k, S) => {
    S && (b += gd(t[S - 1], k));
    const A = Math.round(b);
    if (Rs(k) && (b += Io), k.items.forEach((z, I) => {
      I && (b += Es);
      const T = Math.round(b);
      b += hd(z) * l, p.push({ index: z.index, twin: z.twin, x: T, y: m, w: Math.round(b) - T, h: i });
    }), Rs(k)) {
      b += Io;
      const { g: z, size: I } = k.unit, T = s ? r : Math.round(b) - A;
      x.push({ g: z, size: I, x: A, w: T, h: m + i + h, label: u, last: d });
    }
  });
  const g = m + i + (c ? h : 0);
  return n.push({ top: a, height: g, tiles: p, panels: x }), a + g + (c ? d ? ei : 0 : Es);
}
function Vv(n, t, a) {
  const r = n.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === t) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = r[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Jv(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Sl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Do = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function pd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Zv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function cc(n, t, a, r = pd(t)) {
  const s = t.filter((l) => Do[n].has(l, r, a)), o = vd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Qv(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Ai(n) {
  try {
    const t = Uint8Array.from(atob(n), (B) => B.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, m = r >> 15, h = Math.max(3, m ? c ? 5 : 7 : r & 7), p = Math.max(3, m ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, b = 0;
    const g = (B, U, q) => {
      const ne = [];
      for (let le = 0; le < U; le++)
        for (let X = le ? 0 : 1; X * U < B * (U - le); X++) {
          const re = t[x + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ne.push((re / 7.5 - 1) * q);
        }
      return ne;
    }, k = g(h, p, i), S = g(3, 3, u * 1.25), A = g(3, 3, d * 1.25), z = h / p, I = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), T = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), P = document.createElement("canvas");
    P.width = I, P.height = T;
    const j = P.getContext("2d", { willReadFrequently: !0 }), D = j.createImageData(I, T), O = [], N = [];
    for (let B = 0, U = 0; B < T; B++)
      for (let q = 0; q < I; q++, U += 4) {
        let ne = s, le = o, X = l;
        for (let G = 0; G < h; G++) O[G] = Math.cos(Math.PI / I * (q + 0.5) * G);
        for (let G = 0; G < p; G++) N[G] = Math.cos(Math.PI / T * (B + 0.5) * G);
        for (let G = 0, $ = 0; G < p; G++)
          for (let J = G ? 0 : 1; J * p < h * (p - G); J++, $++)
            ne += k[$] * O[J] * N[G] * 2;
        for (let G = 0, $ = 0; G < 3; G++)
          for (let J = G ? 0 : 1; J < 3 - G; J++, $++) {
            const he = O[J] * N[G] * 2;
            le += S[$] * he, X += A[$] * he;
          }
        const re = ne - 2 / 3 * le, ye = (3 * ne - re + X) / 2, H = ye - X;
        D.data[U] = Math.max(0, Math.min(255, Math.round(255 * ye))), D.data[U + 1] = Math.max(0, Math.min(255, Math.round(255 * H))), D.data[U + 2] = Math.max(0, Math.min(255, Math.round(255 * re))), D.data[U + 3] = 255;
      }
    return j.putImageData(D, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var $v = /* @__PURE__ */ M("<span> </span>"), eg = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), tg = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function ng(n, t) {
  Ft(t, !0);
  const a = /* @__PURE__ */ W(() => [
    t.best && "Best",
    Xo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = tg();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  Et(c, 20, () => e(a), (p) => p, (p, x) => {
    var b = $v();
    let g;
    var k = f(b);
    L(
      (S) => {
        g = Ke(b, 1, "svelte-1q5l86f", null, g, S), C(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Xo(t.shot) })
      ]
    ), w(p, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var m = (p) => {
      var x = fn("Discard");
      w(p, x);
    }, h = (p) => {
      var x = eg(), b = Je(x), g = f(b);
      L(() => C(g, t.shot.old ? "Turned down before" : "Discarded")), w(p, x);
    };
    K(d, (p) => {
      t.kept ? p(m) : p(h, -1);
    });
  }
  L(
    (p, x) => {
      s = Ke(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Xt(r, "", o, p), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", x), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ai(t.shot.th)})` : null
      }),
      () => Xl(t.shot)
    ]
  ), Z("contextmenu", r, function(...p) {
    t.onmenu?.apply(this, p);
  }), Z("click", l, function(...p) {
    t.onopen?.apply(this, p);
  }), Z("click", u, function(...p) {
    t.onflip?.apply(this, p);
  }), w(n, r), jt();
}
Wt(["contextmenu", "click"]);
const md = "photos.theme", _d = "dark", ag = { dark: "#000000", light: "#ffffff" };
function bd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", ag[n]), n;
}
function Ri() {
  return document.documentElement.dataset.theme === "light" ? "light" : _d;
}
function rg() {
  const n = localStorage.getItem(md);
  return bd(n === "dark" || n === "light" ? n : _d);
}
function Pi(n) {
  return localStorage.setItem(md, n), bd(n);
}
var sg = /* @__PURE__ */ Jn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), og = /* @__PURE__ */ Jn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), lg = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ti(n, t) {
  Ft(t, !0);
  let a = /* @__PURE__ */ Q(Gt(Ri()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = lg(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = sg();
      w(u, d);
    }, c = (u) => {
      var d = og();
      w(u, d);
    };
    K(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  L(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), Z("click", s, () => _(a, Pi(e(a) === "dark" ? "light" : "dark"), !0)), w(n, s), jt();
}
Wt(["click"]);
var ig = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), cg = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function fl(n, t) {
  Ft(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = cg();
  let i;
  var c = f(l), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  {
    var p = (k) => {
      var S = ha(), A = Je(S);
      ko(A, r), w(k, S);
    }, x = (k) => {
      var S = ig(), A = f(S);
      L(() => C(A, a())), w(k, S);
    };
    K(h, (k) => {
      r() ? k(p) : k(x, -1);
    });
  }
  var b = v(m, 2), g = f(b);
  ti(g, {}), Rn(c, (k) => Pn?.(k)), Hs(() => Nr(c, "clientHeight", o)), L(() => i = Ke(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Z("click", d, () => location.assign("/")), w(n, l), jt();
}
Wt(["click"]);
var ug = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), dg = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), fg = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), hg = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), vg = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), gg = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), pg = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), mg = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), _g = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function bg(n, t) {
  Ft(t, !0);
  const a = 15, r = /* @__PURE__ */ W(() => t.members[t.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const ce = t.members.findIndex((Ge) => Ge.g === e(r).g), we = t.members.filter((Ge) => Ge.g === e(r).g).length, Ze = we > a ? t.index : ce + Math.floor((we - 1) / 2), tt = Math.max(0, Math.min(Ze - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(tt, tt + a).map((Ge, Ne) => ({ item: Ge, at: tt + Ne }));
  }), l = /* @__PURE__ */ W(() => t.members.map((ce, we) => ({ item: ce, at: we })).filter(({ item: ce, at: we }) => Math.abs(we - t.index) < 2 || ce.g === e(r).g && Math.abs(we - t.index) < 12));
  let i = /* @__PURE__ */ Q(0), c = /* @__PURE__ */ Q(0);
  function u(ce) {
    if (!ce.w || !ce.h) return { w: e(i), h: e(c) };
    const we = Math.min(e(i) / ce.w, e(c) / ce.h);
    return { w: Math.round(ce.w * we), h: Math.round(ce.h * we) };
  }
  let d = /* @__PURE__ */ Q(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let m = /* @__PURE__ */ Q(null);
  Pt(() => {
    t.index, e(m)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = _g(), p = f(h), x = f(p), b = f(x), g = v(x, 2), k = f(g), S = v(g, 2);
  {
    var A = (ce) => {
      var we = ug(), Ze = f(we);
      L((tt) => C(Ze, tt), [() => Xo(e(r))]), w(ce, we);
    }, z = /* @__PURE__ */ W(() => Xo(e(r)));
    K(S, (ce) => {
      e(z) && ce(A);
    });
  }
  var I = v(S, 4), T = f(I), P = v(I, 2);
  Rn(P, (ce) => Pn?.(ce));
  var j = v(p, 2), D = f(j);
  Rn(D, (ce) => Pn?.(ce));
  var O = v(D, 2);
  let N;
  var B = f(O);
  Et(B, 21, () => e(l), ({ item: ce, at: we }) => ce.s, (ce, we) => {
    let Ze = () => e(we).item, tt = () => e(we).at;
    const Ge = /* @__PURE__ */ W(() => u(Ze()));
    var Ne = dg();
    let Qe, Me;
    L(
      (Xe, ot) => {
        ve(Ne, "src", Xe), Qe = Ke(Ne, 1, "svelte-nogjv9", null, Qe, { now: tt() === t.index }), Me = Xt(Ne, "", Me, ot);
      },
      [
        () => uv(Ze()),
        () => ({
          width: `${e(Ge).w ?? ""}px`,
          height: `${e(Ge).h ?? ""}px`,
          "background-image": `url(${Xl(Ze()) ?? ""})`
        })
      ]
    ), w(ce, Ne);
  });
  var U = v(B, 2);
  {
    var q = (ce) => {
      var we = fg();
      w(ce, we);
    };
    K(U, (ce) => {
      e(s) && ce(q);
    });
  }
  var ne = v(O, 2);
  {
    var le = (ce) => {
      const we = /* @__PURE__ */ W(() => u(e(s)));
      var Ze = hg(), tt = f(Ze), Ge = f(tt);
      let Ne;
      var Qe = v(tt, 2), Me = f(Qe);
      L(
        (Xe) => {
          ve(Ge, "src", `/d/${e(s).s ?? ""}.webp?now`), Ne = Xt(Ge, "", Ne, {
            width: `${e(we).w ?? ""}px`,
            height: `${e(we).h ?? ""}px`
          }), C(Me, `Already in your library${Xe ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Vl(e(s).t.slice(0, 10))}` : ""
        ]
      ), w(ce, Ze);
    };
    K(ne, (ce) => {
      e(s) && ce(le);
    });
  }
  var X = v(ne, 2);
  Rn(X, (ce) => Pn?.(ce));
  var re = v(j, 2), ye = f(re);
  Et(ye, 21, () => e(o), ({ item: ce, at: we }) => ce.s, (ce, we) => {
    let Ze = () => e(we).item, tt = () => e(we).at;
    var Ge = vg();
    let Ne;
    var Qe = f(Ge);
    L(
      (Me) => {
        Ne = Ke(Ge, 1, "small svelte-nogjv9", null, Ne, {
          now: tt() === t.index,
          out: !t.kept[Ze().s],
          linked: tt() > 0 && t.members[tt() - 1].g === Ze().g
        }), ve(Ge, "aria-label", Ze().files[0]), ve(Qe, "src", Me);
      },
      [() => Xl(Ze())]
    ), Z("click", Ge, () => t.ongo(tt() - t.index)), w(ce, Ge);
  }), Kn(ye, (ce) => _(m, ce), () => e(m));
  var H = v(ye, 2), G = f(H);
  {
    var $ = (ce) => {
      var we = pg(), Ze = f(we);
      {
        var tt = (Ne) => {
          var Qe = gg(), Me = v(Je(Qe));
          L(() => C(Me, ` of ${t.group.length ?? ""}`)), w(Ne, Qe);
        }, Ge = (Ne) => {
          var Qe = fn();
          L((Me) => C(Qe, `${Me ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), w(Ne, Qe);
        };
        K(Ze, (Ne) => {
          t.best ? Ne(tt) : Ne(Ge, -1);
        });
      }
      w(ce, we);
    };
    K(G, (ce) => {
      t.group.length > 1 && ce($);
    });
  }
  var J = v(G, 2);
  let he;
  var ke = f(J), de = v(J, 2), ie = f(de), _e = v(ie), We = f(_e), ge = v(de, 2);
  {
    var Ae = (ce) => {
      var we = mg();
      Z("click", we, function(...Ze) {
        t.onbest?.apply(this, Ze);
      }), w(ce, we);
    };
    K(ge, (ce) => {
      t.group.length > 1 && ce(Ae);
    });
  }
  Rn(H, (ce) => Pn?.(ce)), Kn(h, (ce) => _(d, ce), () => e(d)), L(
    (ce, we, Ze, tt) => {
      ve(h, "aria-label", e(r).files[0]), C(b, ce), C(k, `${we ?? ""}${Ze ?? ""} · ${tt ?? ""}`), C(T, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, N = Ke(O, 1, "svelte-nogjv9", null, N, { out: !t.kept[e(r).s] }), X.disabled = t.index === t.members.length - 1, he = Ke(J, 1, "state svelte-nogjv9", null, he, { gone: !t.kept[e(r).s] }), C(ke, t.kept[e(r).s] ? "Keeping" : "Discarded"), C(ie, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), C(We, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Vl(fd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => ea(e(r).bytes)
    ]
  ), Ct("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), Ct("wheel", h, (ce) => ce.preventDefault()), Z("click", P, function(...ce) {
    t.onclose?.apply(this, ce);
  }), Z("click", D, () => t.ongo(-1)), Nr(B, "clientWidth", (ce) => _(i, ce)), Nr(B, "clientHeight", (ce) => _(c, ce)), Z("click", X, () => t.ongo(1)), Z("click", de, function(...ce) {
    t.onflip?.apply(this, ce);
  }), w(n, h), jt();
}
Wt(["click"]);
var wg = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), yg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), xg = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), kg = /* @__PURE__ */ M("<div><!></div>"), Sg = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Mg = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Eg = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Tg = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Ag = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Rg = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), uc = /* @__PURE__ */ M("<li> </li>"), Pg = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), zg = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Og = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Lg = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Cg = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Ng = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Ig(n, t) {
  Ft(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Q([]), o = /* @__PURE__ */ Q(Gt({})), l = /* @__PURE__ */ Q(!1), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q("all"), u = /* @__PURE__ */ Q([]), d = /* @__PURE__ */ Q(
    0
    // what a key acts on
  ), m = /* @__PURE__ */ Q(
    !1
    // drawn round it once a key has been used
  ), h = !1, p = /* @__PURE__ */ Q(!1), x = /* @__PURE__ */ Q(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ Q([]), g = /* @__PURE__ */ Q(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ Q(0), S = /* @__PURE__ */ Q(0), A = /* @__PURE__ */ Q(800), z = /* @__PURE__ */ Q(56);
  const I = /* @__PURE__ */ W(() => pd(e(s))), T = /* @__PURE__ */ W(() => new Set([...e(I).values()].filter((oe) => oe.length > 1).map((oe) => Sl(oe).s))), P = /* @__PURE__ */ W(() => Xv(e(u), e(k))), j = /* @__PURE__ */ W(() => e(P).rows.filter((oe) => oe.top + oe.height > e(S) - r && oe.top < e(S) + e(A) + r)), D = /* @__PURE__ */ W(() => {
    const oe = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ee of e(s))
      e(o)[ee.s] ? (oe.keeping += 1, oe.bytes += ee.bytes, ee.k === "video" && (oe.videos += 1)) : ee.old || (oe.discarding += 1);
    return oe;
  }), O = /* @__PURE__ */ W(() => Zl(e(D).keeping - e(D).videos, e(D).videos)), N = /* @__PURE__ */ W(() => Object.keys(Do).map((oe) => [
    oe,
    e(s).reduce((ee, Te) => ee + (Do[oe].has(Te, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function B() {
    try {
      _(s, Zv((await Ta.shots()).shots)), _(o, Object.fromEntries(e(s).map((oe) => [oe.s, oe.keep])), !0), e(l) ? _(u, cc(e(c), e(s), e(o))) : await le(q.view ?? e(c)), _(l, !0);
    } catch (oe) {
      _(i, oe.message, !0);
    }
  }
  const U = "photos.import.places";
  let q = {};
  const ne = () => {
    e(l) && (q = {
      ...q,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(U, JSON.stringify(q)));
  };
  wn(() => {
    const oe = JSON.parse(sessionStorage.getItem(U) ?? "{}");
    oe.of === t.batch.created_at && (q = oe), B();
  });
  async function le(oe) {
    ne();
    const ee = oe === e(c) && e(l) ? 0 : q[oe] ?? 0;
    _(c, oe, !0), _(u, cc(oe, e(s), e(o), e(I))), _(d, 0), _(m, h = !1, !0), await Cr(), scrollTo(0, ee);
  }
  let X = Promise.resolve();
  function re(oe) {
    for (const [ee, Te] of oe) e(o)[ee] = Te;
    X = X.then(async () => {
      try {
        for (const ee of [!0, !1]) {
          const Te = oe.filter((De) => De[1] === ee).map((De) => De[0]);
          Te.length && await Ta.choose(ee ? "keep" : "discard", Te);
        }
        _(i, "");
      } catch (ee) {
        await B(), _(i, `That was not saved. ${ee.message}`);
      }
    });
  }
  function ye(oe) {
    const ee = oe.filter(([Te, De]) => e(o)[Te.s] !== De).map(([Te, De]) => [Te.s, De]);
    return ee.length ? (_(b, [
      ...e(b),
      ee.map(([Te, De]) => [Te, !De])
    ]), re(ee), !0) : !1;
  }
  function H() {
    const oe = e(b).at(-1);
    if (!oe) return;
    _(b, e(b).slice(0, -1)), re(oe);
    const ee = e(u).findIndex((Te) => Te.s === oe[0][0]);
    ee >= 0 && ke(ee);
  }
  const G = (oe, ee) => ye(e(I).get(oe).map((Te) => [Te, ee]));
  function $(oe) {
    const ee = Sl(e(I).get(oe));
    ye(e(I).get(oe).map((Te) => [Te, Te === ee])), e(p) && e(u).includes(ee) && ke(e(u).indexOf(ee));
  }
  function J(oe) {
    _(d, oe, !0), h = _(p, !0);
  }
  function he(oe) {
    const ee = [
      { label: "Open", run: () => J(e(u).indexOf(oe)) },
      {
        label: e(o)[oe.s] ? "Discard" : "Keep",
        run: () => ye([[oe, !e(o)[oe.s]]])
      }
    ];
    return e(I).get(oe.g).length < 2 ? ee : [
      ...ee,
      {
        label: "Keep only the best alike",
        run: () => $(oe.g)
      },
      { label: "Keep all alike", run: () => G(oe.g, !0) },
      { label: "Discard all alike", run: () => G(oe.g, !1) }
    ];
  }
  async function ke(oe) {
    _(d, Math.min(Math.max(oe, 0), e(u).length - 1), !0), _(m, h = !0, !0), e(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Cr();
    const ee = de(e(d));
    if (!ee) return;
    const Te = e(z) + 30;
    ee.top < scrollY ? scrollTo({ top: ee.top - 12 }) : ee.top + ee.height + Te > scrollY + innerHeight - 90 && scrollTo({ top: ee.top + ee.height + Te - innerHeight + 90 });
  }
  const de = (oe) => e(P).rows.find((ee) => ee.tiles?.some((Te) => Te.index === oe));
  function ie() {
    const oe = de(e(d)), ee = oe && oe.top + e(z) + 30 - scrollY;
    return h && oe && ee + oe.height > e(z) && ee < innerHeight;
  }
  function _e(oe) {
    if (!oe.movementX && !oe.movementY) return;
    const ee = oe.target.closest("[data-shot]");
    ee && (_(d, Number(ee.dataset.at), !0), h = !0, _(m, !1));
  }
  function We(oe) {
    if (e(x) || e(g) || !e(u).length || oe.altKey || oe.metaKey) return;
    const ee = oe.key.length === 1 ? oe.key.toLowerCase() : oe.key, Te = e(u)[e(d)];
    if (oe.ctrlKey) {
      if (ee !== "z") return;
      H();
    } else if (ee === "Escape") _(p, !1);
    else if (ee === "?") _(x, "keys");
    else if (ee === "u") H();
    else {
      if ((ee === "Enter" || ee === " ") && oe.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ge.has(ee)) {
        if (!e(p) && !ie()) ke(ce());
        else if (e(p) && (ee === "ArrowUp" || ee === "ArrowDown"))
          ke(Jv(e(u), e(d), ee === "ArrowDown" ? 1 : -1));
        else if (ee.startsWith("Arrow")) ke(Vv(e(P).rows, e(d), ee));
        else if (ee === "Enter" || ee === " ")
          _(p, !e(p)), _(m, !0);
        else if (ee === "a") G(Te.g, !0);
        else if (ee === "b") $(Te.g);
        else if (ee === "k") ye([[Te, !0]]);
        else if ((ee === "x" || ee === "Delete") && oe.shiftKey) G(Te.g, !1);
        else if (ee === "x" || ee === "Delete") {
          const De = e(o)[Te.s];
          ye([[Te, !De]]), De && e(p) && ke(e(d) + 1);
        }
      } else return;
    }
    !e(p) && !oe.ctrlKey && ee.length === 1 && _(m, h, !0), oe.preventDefault();
  }
  const ge = /* @__PURE__ */ new Set([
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
  function Ae(oe) {
    const ee = oe.filter((Te) => e(u)[Te].k === "video").length;
    return Zl(oe.length - ee, ee);
  }
  function ce() {
    return e(P).rows.find((ee) => ee.tiles?.some((Te) => Te.index !== void 0) && ee.top >= scrollY)?.tiles.find((ee) => ee.index !== void 0).index ?? 0;
  }
  function we(oe) {
    const ee = e(I).get(oe.g), Te = ee.filter((ct) => e(o)[ct.s]), De = oe.size < ee.length ? `${oe.size} of ${ee.length} alike` : `${ee.length} alike`;
    return {
      several: ee.length > 1,
      says: ee.length > 1 ? De : "Like one you have",
      twin: ee.length > 1 && ee.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Te.length < ee.length ? `keeping ${Te.length ? pt(Te.length) : "none"}` : "",
      best: Te.length === 1 && Te[0] === Sl(ee),
      all: Te.length === ee.length,
      none: !Te.length
    };
  }
  var Ze = Ng();
  Ct("keydown", pn, We), Ct("pagehide", pn, ne);
  var tt = Je(Ze);
  fl(tt, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(oe) {
      _(z, oe, !0);
    },
    children: (oe, ee) => {
      var Te = ha(), De = Je(Te);
      Et(De, 17, () => e(N), ([ct, yt]) => ct, (ct, yt) => {
        var He = /* @__PURE__ */ W(() => ls(e(yt), 2));
        let Le = () => e(He)[0], ut = () => e(He)[1];
        var gt = ha(), St = Je(gt);
        {
          var ft = (V) => {
            var be = wg();
            let Be;
            var $e = f(be), mt = v($e), _t = f(mt);
            L(
              (lt) => {
                Be = Ke(be, 1, "menu", null, Be, { on: e(c) === Le() }), ve(be, "aria-pressed", e(c) === Le()), C($e, `${Do[Le()].label ?? ""} `), C(_t, lt);
              },
              [() => pt(ut())]
            ), Z("click", be, () => le(Le())), w(V, be);
          };
          K(St, (V) => {
            (ut() || Le() === "all" || Le() === e(c)) && V(ft);
          });
        }
        w(ct, gt);
      }), w(oe, Te);
    },
    $$slots: { default: !0 }
  });
  var Ge = v(tt, 2);
  let Ne;
  var Qe = f(Ge);
  let Me;
  Et(Qe, 21, () => e(j), (oe) => oe.top, (oe, ee) => {
    var Te = ha(), De = Je(Te);
    {
      var ct = (He) => {
        var Le = Mg();
        let ut;
        var gt = f(Le);
        Et(gt, 17, () => e(ee).panels, (ft) => ft.x, (ft, V) => {
          var be = kg();
          let Be, $e;
          var mt = f(be);
          {
            var _t = (lt) => {
              const Tt = /* @__PURE__ */ W(() => we(e(V)));
              var Ce = xg(), ht = Je(Ce), Nt = f(ht), Rt = f(Nt), kt = v(Nt, 2);
              {
                var xe = (Pe) => {
                  var rt = fn();
                  L((it) => C(rt, it), [
                    () => [e(Tt).twin, e(Tt).keeping].filter(Boolean).join(", ")
                  ]), w(Pe, rt);
                };
                K(kt, (Pe) => {
                  e(V).w > 480 && Pe(xe);
                });
              }
              var Oe = v(ht, 2);
              {
                var Ue = (Pe) => {
                  var rt = yg(), it = Je(rt), et = v(it, 2), bt = v(et, 2);
                  L(() => {
                    it.disabled = e(Tt).best, et.disabled = e(Tt).all, bt.disabled = e(Tt).none;
                  }), Z("click", it, () => $(e(V).g)), Z("click", et, () => G(e(V).g, !0)), Z("click", bt, () => G(e(V).g, !1)), w(Pe, rt);
                };
                K(Oe, (Pe) => {
                  e(Tt).several && Pe(Ue);
                });
              }
              L(() => C(Rt, e(Tt).says)), w(lt, Ce);
            };
            K(mt, (lt) => {
              e(V).label && lt(_t);
            });
          }
          L(() => {
            Be = Ke(be, 1, "panel svelte-1bn1j5r", null, Be, { first: e(V).label, last: e(V).last }), $e = Xt(be, "", $e, {
              left: `${e(V).x ?? ""}px`,
              width: `${e(V).w ?? ""}px`,
              height: `${e(V).h ?? ""}px`
            });
          }), w(ft, be);
        });
        var St = v(gt, 2);
        Et(St, 17, () => e(ee).tiles, (ft) => ft.twin ? `twin ${ft.x}` : e(u)[ft.index].s, (ft, V) => {
          var be = ha(), Be = Je(be);
          {
            var $e = (_t) => {
              var lt = Sg();
              let Tt;
              var Ce = f(lt);
              L(() => {
                Tt = Xt(lt, "", Tt, {
                  left: `${e(V).x ?? ""}px`,
                  top: `${e(V).y ?? ""}px`,
                  width: `${e(V).w ?? ""}px`,
                  height: `${e(V).h ?? ""}px`
                }), ve(Ce, "src", `/t/${e(V).twin.s ?? ""}.webp?now`);
              }), w(_t, lt);
            }, mt = (_t) => {
              const lt = /* @__PURE__ */ W(() => e(u)[e(V).index]);
              {
                let Tt = /* @__PURE__ */ W(() => e(T).has(e(lt).s)), Ce = /* @__PURE__ */ W(() => e(m) && e(d) === e(V).index);
                ng(_t, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e(V);
                  },
                  get kept() {
                    return e(o)[e(lt).s];
                  },
                  get best() {
                    return e(Tt);
                  },
                  get focused() {
                    return e(Ce);
                  },
                  onopen: () => J(e(V).index),
                  onflip: () => ye([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (ht) => {
                    ht.preventDefault(), _(d, e(V).index, !0), _(g, { x: ht.clientX, y: ht.clientY, shot: e(lt) });
                  }
                });
              }
            };
            K(Be, (_t) => {
              e(V).twin ? _t($e) : _t(mt, -1);
            });
          }
          w(ft, be);
        }), L(() => ut = Xt(Le, "", ut, {
          top: `${e(ee).top ?? ""}px`,
          height: `${e(ee).height ?? ""}px`
        })), w(He, Le);
      }, yt = (He) => {
        var Le = Eg();
        let ut;
        var gt = f(Le), St = v(gt), ft = f(St);
        L(
          (V, be) => {
            ut = Xt(Le, "", ut, { top: `${e(ee).top ?? ""}px` }), C(gt, `${V ?? ""} `), C(ft, be);
          },
          [
            () => Vl(e(ee).day),
            () => Ae(e(ee).indices)
          ]
        ), w(He, Le);
      };
      K(De, (He) => {
        e(ee).tiles ? He(ct) : He(yt, -1);
      });
    }
    w(oe, Te);
  });
  var Xe = v(Qe, 2);
  {
    var ot = (oe) => {
      var ee = Tg(), Te = f(ee);
      L(() => C(Te, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), w(oe, ee);
    };
    K(Xe, (oe) => {
      e(l) && !e(u).length && oe(ot);
    });
  }
  var wt = v(Ge, 2);
  {
    var Ie = (oe) => {
      var ee = Rg(), Te = f(ee);
      {
        var De = (_t) => {
          var lt = Ag(), Tt = f(lt);
          L(() => C(Tt, e(i) || a())), w(_t, lt);
        };
        K(Te, (_t) => {
          (e(i) || a()) && _t(De);
        });
      }
      var ct = v(Te, 2), yt = f(ct);
      let He;
      var Le = v(f(yt)), ut = f(Le), gt = v(Le, 4);
      let St;
      var ft = f(gt), V = v(yt, 2), be = v(V, 2), Be = v(be, 2), $e = v(Be, 2), mt = f($e);
      Rn(ct, (_t) => Pn?.(_t)), L(
        (_t, lt, Tt) => {
          He = Xt(yt, "", He, _t), C(ut, lt), St = Ke(gt, 1, "svelte-1bn1j5r", null, St, { some: e(D).discarding }), C(ft, Tt), Be.disabled = !e(b).length, $e.disabled = !e(l), C(mt, e(O) ? `Add ${e(O)}` : "Finish");
        },
        [
          () => ({ "--digits": `${pt(e(s).length).length ?? ""}ch` }),
          () => pt(e(D).keeping),
          () => pt(e(D).discarding)
        ]
      ), Z("click", V, () => _(x, "cancel")), Z("click", be, () => _(x, "keys")), Z("click", Be, H), Z("click", $e, () => _(x, "add")), w(oe, ee);
    };
    K(wt, (oe) => {
      (e(l) || e(i)) && oe(Ie);
    });
  }
  var Ve = v(wt, 2);
  {
    var fe = (oe) => {
      {
        let ee = /* @__PURE__ */ W(() => he(e(g).shot));
        Ti(oe, {
          get x() {
            return e(g).x;
          },
          get y() {
            return e(g).y;
          },
          get items() {
            return e(ee);
          },
          onclose: () => _(g, null)
        });
      }
    };
    K(Ve, (oe) => {
      e(g) && oe(fe);
    });
  }
  var me = v(Ve, 2);
  {
    var Ee = (oe) => {
      const ee = /* @__PURE__ */ W(() => e(I).get(e(u)[e(d)].g));
      {
        let Te = /* @__PURE__ */ W(() => e(T).has(e(u)[e(d)].s));
        bg(oe, {
          get members() {
            return e(u);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Te);
          },
          get group() {
            return e(ee);
          },
          ongo: (De) => ke(e(d) + De),
          onflip: () => ye([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => $(e(u)[e(d)].g),
          onclose: () => _(p, !1)
        });
      }
    };
    K(me, (oe) => {
      e(p) && e(u)[e(d)] && oe(Ee);
    });
  }
  var Fe = v(me, 2);
  {
    var at = (oe) => {
      {
        let ee = /* @__PURE__ */ W(() => e(O) ? `Add ${e(O)}?` : "Finish without adding any?"), Te = /* @__PURE__ */ W(() => e(O) ? `Add ${e(O)}` : "Finish");
        kl(oe, {
          get title() {
            return e(ee);
          },
          get yes() {
            return e(Te);
          },
          onno: () => _(x, ""),
          onyes: async () => {
            _(x, ""), await X, t.onadd();
          },
          children: (De, ct) => {
            var yt = Pg(), He = f(yt);
            {
              var Le = (be) => {
                var Be = uc(), $e = f(Be);
                L((mt) => C($e, `${mt ?? ""} will be copied into the library.`), [() => ea(e(D).bytes)]), w(be, Be);
              };
              K(He, (be) => {
                e(O) && be(Le);
              });
            }
            var ut = v(He, 2);
            {
              var gt = (be) => {
                var Be = uc(), $e = f(Be);
                L((mt) => C($e, `The ${mt ?? ""} discarded will be remembered as turned down.`), [() => pt(e(D).discarding)]), w(be, Be);
              };
              K(ut, (be) => {
                e(D).discarding && be(gt);
              });
            }
            var St = v(ut, 2), ft = v(f(St)), V = f(ft);
            L(
              (be) => {
                ve(ft, "title", t.batch.source), C(V, be);
              },
              [() => ul(t.batch.source)]
            ), w(De, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, vt = (oe) => {
      kl(oe, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ee, Te) => {
          var De = zg();
          w(ee, De);
        },
        $$slots: { default: !0 }
      });
    }, At = (oe) => {
      kl(oe, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(x, ""),
        onyes: () => _(x, ""),
        children: (ee, Te) => {
          var De = Cg(), ct = Je(De);
          Et(
            ct,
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
            ([yt, He]) => yt,
            (yt, He) => {
              var Le = /* @__PURE__ */ W(() => ls(He, 2));
              let ut = () => e(Le)[0], gt = () => e(Le)[1];
              var St = Lg(), ft = Je(St);
              Et(ft, 20, () => ut().split(" "), (Be) => Be, (Be, $e) => {
                var mt = Og(), _t = f(mt);
                L(() => C(_t, $e)), w(Be, mt);
              });
              var V = v(ft, 2), be = f(V);
              L(() => C(be, gt())), w(yt, St);
            }
          ), w(ee, De);
        },
        $$slots: { default: !0 }
      });
    };
    K(Fe, (oe) => {
      e(x) === "add" ? oe(at) : e(x) === "cancel" ? oe(vt, 1) : e(x) === "keys" && oe(At, 2);
    });
  }
  L(() => {
    Ne = Xt(Ge, "", Ne, { "padding-top": `${e(z) + 30}px` }), Me = Xt(Qe, "", Me, { height: `${e(P).height ?? ""}px` });
  }), Fh("y", () => e(S), (oe) => _(S, oe, !0)), sd("innerHeight", (oe) => _(A, oe, !0)), Z("pointermove", Qe, _e), Nr(Qe, "clientWidth", (oe) => _(k, oe)), w(n, Ze), jt();
}
Wt(["click", "pointermove"]);
var Dg = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Fg = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), jg = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Bg = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Hg(n, t) {
  Ft(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(void 0);
  async function u() {
    _(s, (await Ta.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  wn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const h = (await Ta.pick()).path;
      h && (_(r, h, !0), await Cr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      _(i, h.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function m(h) {
    _(l, h, !0), _(i, ""), await t.onscan(h), _(l, "");
  }
  Ei(n, {
    title: "Where are the new photos?",
    children: (h, p) => {
      var x = Bg(), b = v(Je(x), 2);
      Et(
        b,
        17,
        () => e(s) ?? [],
        (O) => O.path,
        (O, N) => {
          var B = Dg(), U = v(f(B), 2), q = f(U), ne = f(q), le = v(q, 2), X = f(le), re = v(U, 2), ye = f(re);
          L(
            (H, G) => {
              B.disabled = !!e(l), ve(B, "title", e(N).path), C(ne, e(N).label || "Card"), C(X, `${H ?? ""} · ${G ?? ""} on it`), C(ye, e(l) === e(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => ul(e(N).path, 40),
              () => ea(e(N).used)
            ]
          ), Z("click", B, () => m(e(N).path)), w(O, B);
        },
        (O) => {
          var N = Fg(), B = f(N);
          L(() => C(B, e(s) ? "Put a card in and it will show up here." : "")), w(O, N);
        }
      );
      var g = v(b, 2), k = v(f(g), 2), S = f(k);
      di(S);
      var A = v(S, 2), z = f(A), I = v(A, 2);
      let T;
      var P = f(I);
      Kn(I, (O) => _(c, O), () => e(c));
      var j = v(g, 2);
      {
        var D = (O) => {
          var N = jg(), B = f(N);
          L(() => C(B, e(i) || a())), w(O, N);
        };
        K(j, (O) => {
          (e(i) || a()) && O(D);
        });
      }
      L(
        (O, N) => {
          ve(S, "title", e(r)), A.disabled = e(o), C(z, e(o) ? "Choosing…" : "Choose…"), T = Ke(I, 1, "menu", null, T, O), I.disabled = N, C(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ct("submit", g, (O) => {
        O.preventDefault(), m(e(r));
      }), go(S, () => e(r), (O) => _(r, O)), Z("click", A, d), w(h, x);
    },
    $$slots: { default: !0 }
  }), jt();
}
Wt(["click"]);
var qg = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Wg = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Yg = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ug = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Kg = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Gg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Xg = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Vg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Jg = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Zg = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Qg(n, t) {
  Ft(t, !0);
  const a = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, r = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ W(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? ea(x) : pt(x), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), m = /* @__PURE__ */ W(() => e(d) > 0.05 ? fv(e(l).left) : ""), h = /* @__PURE__ */ W(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), p = /* @__PURE__ */ W(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ W(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Ei(n, {
      get title() {
        return e(x);
      },
      children: (b, g) => {
        var k = Zg(), S = Je(k), A = f(S), z = v(S, 2);
        {
          var I = (T) => {
            var P = Jg(), j = Je(P);
            vo(j, () => e(i), (H) => {
              var G = qg();
              let $;
              var J = f(G);
              let he;
              L(
                (ke) => {
                  $ = Ke(G, 1, "track svelte-1p70u5a", null, $, { unknown: t.running && !e(d) }), ve(G, "aria-label", a[e(o)[e(i)]]), ve(G, "aria-valuenow", ke), he = Xt(J, "", he, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), w(H, G);
            });
            var D = v(j, 2), O = f(D), N = f(O), B = v(O, 2), U = f(B), q = v(D, 2);
            Et(q, 22, () => e(o), (H) => H, (H, G, $) => {
              var J = Yg();
              let he;
              var ke = f(J), de = f(ke);
              {
                var ie = (We) => {
                  var ge = Wg();
                  w(We, ge);
                };
                K(de, (We) => {
                  e($) < e(i) && We(ie);
                });
              }
              var _e = v(ke);
              L(() => {
                ve(J, "aria-current", e($) === e(i) ? "step" : void 0), he = Ke(J, 1, "svelte-1p70u5a", null, he, {
                  done: e($) < e(i),
                  now: e($) === e(i),
                  still: !t.running
                }), C(_e, ` ${a[G] ?? ""}`);
              }), w(H, J);
            });
            var ne = v(q, 2);
            {
              var le = (H) => {
                var G = Kg(), $ = f(G), J = f($), he = f(J), ke = v(J), de = f(ke), ie = v($, 2);
                Et(ie, 17, () => e(h), ([_e, We]) => _e, (_e, We) => {
                  var ge = /* @__PURE__ */ W(() => ls(e(We), 2));
                  let Ae = () => e(ge)[0], ce = () => e(ge)[1];
                  var we = Ug(), Ze = f(we), tt = f(Ze), Ge = v(Ze), Ne = f(Ge);
                  L(
                    (Qe) => {
                      Ke(we, 1, ll(Ae()), "svelte-1p70u5a"), C(tt, Qe), C(Ne, ce());
                    },
                    [
                      () => t.batch?.files ? pt(t.batch.counts[Ae()] ?? 0) : "–"
                    ]
                  ), w(_e, we);
                }), L(
                  (_e, We) => {
                    C(he, _e), C(de, `found${We ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? pt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${ea(t.batch.bytes)}` : ""
                  ]
                ), w(H, G);
              };
              K(ne, (H) => {
                e(s) || H(le);
              });
            }
            var X = v(ne, 2);
            {
              var re = (H) => {
                var G = Gg(), $ = v(f(G), 2);
                Z("click", $, function(...J) {
                  t.onstop?.apply(this, J);
                }), w(H, G);
              }, ye = (H) => {
                var G = Vg(), $ = f(G);
                let J;
                var he = f($), ke = v($, 2);
                {
                  var de = (_e) => {
                    var We = Xg();
                    Z("click", We, function(...ge) {
                      t.oncancel?.apply(this, ge);
                    }), w(_e, We);
                  };
                  K(ke, (_e) => {
                    e(s) || _e(de);
                  });
                }
                var ie = v(ke, 2);
                L(
                  (_e) => {
                    J = Ke($, 1, "svelte-1p70u5a", null, J, _e), C(he, e(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(p)) })
                  ]
                ), Z("click", ie, function(..._e) {
                  t.oncontinue?.apply(this, _e);
                }), w(H, G);
              };
              K(X, (H) => {
                t.running ? H(re) : H(ye, -1);
              });
            }
            L(
              (H) => {
                C(N, `${H ?? ""} `), C(U, t.running ? e(m) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), w(T, P);
          };
          K(z, (T) => {
            t.running !== "drop" && T(I);
          });
        }
        L(
          (T) => {
            ve(S, "title", t.batch?.source), C(A, `${T ?? ""} `);
          },
          [
            () => t.batch ? ul(t.batch.source, 72) : ""
          ]
        ), w(b, k);
      },
      $$slots: { default: !0 }
    });
  }
  jt();
}
Wt(["click"]);
var $g = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), ep = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), tp = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function np(n, t) {
  Ft(t, !0);
  let a = /* @__PURE__ */ Q(null), r = /* @__PURE__ */ Q("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Q(Gt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(a, await Ta.status(), !0), _(r, "");
    } catch (b) {
      _(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (g) {
      await c(), _(r, g.message, !0);
    }
  }
  Pt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], g = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : g ?? "Add photos";
  }), wn(() => {
    let b = 0;
    const g = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(g, e(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(b);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var m = ha(), h = Je(m);
  {
    var p = (b) => {
      {
        let g = /* @__PURE__ */ W(() => e(a).error || e(r));
        Ig(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Ta.add),
          oncancel: () => u(Ta.drop),
          get error() {
            return e(g);
          }
        });
      }
    }, x = (b) => {
      var g = tp(), k = Je(g);
      fl(k, {});
      var S = v(k, 2), A = f(S);
      {
        var z = (D) => {
          var O = $g(), N = f(O);
          L(() => C(N, e(r) || "Loading…")), w(D, O);
        }, I = (D) => {
          var O = ep();
          w(D, O);
        }, T = (D) => {
          {
            let O = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Hg(D, {
              onscan: (N) => u(() => Ta.scan(N)),
              get error() {
                return e(O);
              }
            });
          }
        }, P = (D) => {
          jv(D, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, j = (D) => {
          {
            let O = /* @__PURE__ */ W(() => e(i) === "start" ? null : e(l)), N = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Qg(D, {
              get batch() {
                return e(O);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(N);
              },
              onstop: () => u(Ta.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Ta.add() : Ta.scan()),
              oncancel: () => u(Ta.drop)
            });
          }
        };
        K(A, (D) => {
          e(a) === null ? D(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? D(T, 2) : e(i) === "done" && !e(a).running ? D(P, 3) : D(j, -1) : D(I, 1);
        });
      }
      w(b, g);
    };
    K(h, (b) => {
      e(i) === "review" && !e(a).running ? b(p) : b(x, -1);
    });
  }
  w(n, m), jt();
}
class ap {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Au(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const rp = /\(.+\)/, sp = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class op extends ap {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = rp.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => sp.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => fh(s, "change", o)
    );
  }
}
const Fs = "G:\\photos", dc = [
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
    toRule: (n) => ({ column: "dir_segment", op: "=", value: n.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (n) => n.key === "" ? "(no extension)" : n.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (n) => ({ column: "ext", op: "=", value: n.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (n) => n.key === "unknown" ? "unknown" : n.key.startsWith(">") ? `over ${n.key.slice(1)} px` : `${n.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (n) => n.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : n.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(n.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (n) => ({ column: "dims", op: "=", value: n.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (n) => n.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (n) => ({
      column: "camera",
      op: "=",
      value: n.key === "exif camera" ? 1 : 0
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
    toRule: (n, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Fs}\\${t}\\${n.key}` : `${Fs}\\${n.key}`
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
    toRule: (n) => ({ column: "dir_under", op: "=", value: n.key })
  }
];
function wd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Fs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function zi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function lp(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const fc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Jo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in fc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${fc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function ip(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function yd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && ip(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Ao = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = cp(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  L(
    (p, x) => {
      Ke(l, 1, ll(t()), "svelte-1vgp6n7"), C(i, a()), C(d, p), C(h, x);
    },
    [
      () => r() === void 0 ? "…" : pt(r()),
      () => r() === void 0 ? "" : ea(s())
    ]
  ), w(n, o);
};
var cp = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), up = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function dp(n, t) {
  Ft(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var c = up(), u = f(c);
  let d;
  var m = v(f(u), 2), h = f(m);
  Ao(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var p = v(h, 2);
  Ao(p, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), b = v(f(x), 2), g = f(b);
  let k;
  var S = f(g);
  Ao(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var A = v(S, 2);
  Ao(A, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = v(g, 2), I = f(z), T = v(b, 2);
  let P;
  var j = f(T);
  {
    var D = (U) => {
      var q = fn("This can take half a minute.");
      w(U, q);
    }, O = (U) => {
      var q = fn("Rules changed since this count. Recounting can take half a minute.");
      w(U, q);
    }, N = (U) => {
      var q = fn();
      L(() => C(q, `Saved rules only, counted at ${s() ?? ""}.`)), w(U, q);
    }, B = (U) => {
      var q = fn("Not counted yet.");
      w(U, q);
    };
    K(j, (U) => {
      e(i) ? U(D) : o() ? U(O, 1) : r() ? U(N, 2) : U(B, -1);
    });
  }
  L(() => {
    d = Ke(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ke(g, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), z.disabled = e(i), C(I, e(i) ? "Counting…" : "Recount"), P = Ke(T, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), Z("click", z, function(...U) {
    t.onfiles?.apply(this, U);
  }), w(n, c), jt();
}
Wt(["click"]);
function xd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function fp(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function hp(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function kd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let hc = "";
var vp = /* @__PURE__ */ M('<span class="badge"> </span>'), gp = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), pp = /* @__PURE__ */ M('<button class="link">Name people</button>'), mp = /* @__PURE__ */ M('<button class="link">Clear</button>'), _p = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), bp = /* @__PURE__ */ M('<span class="n"> </span>'), wp = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), yp = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), xp = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), kp = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Sd(n, t) {
  Ft(t, !0);
  let a = se(t, "dimensions", 19, () => []), r = se(t, "filters", 19, () => ({})), s = se(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
    person: 2,
    people: 2,
    camera: 3,
    lens: 3,
    ext: 3,
    root: 3,
    orient: 4,
    res: 4,
    size: 4,
    gps: 5,
    pair: 5,
    dup: 5,
    dated: 5
  }, i = (z) => {
    const [I, T] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return I !== void 0 && T !== void 0 && I !== T;
  };
  let c = /* @__PURE__ */ Q(Gt(hc)), u = /* @__PURE__ */ Q("");
  const d = (z) => r()[z] ?? [], m = /* @__PURE__ */ W(() => a().find((z) => z.name === e(c)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: I }) => !z && I.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ W(() => e(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ W(() => (e(m)?.options ?? []).filter((z) => e(h).every((I) => z.label.toLowerCase().includes(I))));
  function x(z) {
    _(c, hc = z, !0), _(u, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(u) || (z.preventDefault(), z.stopPropagation(), _(u, ""));
  }
  var g = kp(), k = f(g);
  Et(k, 23, a, (z) => z.name, (z, I, T, P) => {
    const j = /* @__PURE__ */ W(() => d(e(I).name).length);
    var D = gp();
    let O;
    var N = f(D), B = f(N), U = v(N, 2);
    {
      var q = (ne) => {
        var le = vp(), X = f(le);
        L(() => C(X, e(j))), w(ne, le);
      };
      K(U, (ne) => {
        e(j) && ne(q);
      });
    }
    L(
      (ne) => {
        O = Ke(D, 1, "item kind svelte-19tg5h7", null, O, ne), ve(D, "aria-selected", e(I) === e(m)), ve(D, "data-current", e(I) === e(m)), C(B, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(m),
          starts: i(e(T))
        })
      ]
    ), Z("click", D, () => x(e(I).name)), w(z, D);
  });
  var S = v(k, 2);
  {
    var A = (z) => {
      var I = xp(), T = f(I), P = f(T), j = f(P), D = v(P, 2);
      {
        var O = (X) => {
          var re = pp();
          Z("click", re, () => location.assign("/people")), w(X, re);
        };
        K(D, (X) => {
          e(m).name === "person" && !gn && X(O);
        });
      }
      var N = v(D, 2);
      {
        var B = (X) => {
          var re = mp();
          Z("click", re, () => s()(e(m).name, [])), w(X, re);
        }, U = /* @__PURE__ */ W(() => d(e(m).name).length);
        K(N, (X) => {
          e(U) && X(B);
        });
      }
      var q = v(T, 2);
      {
        var ne = (X) => {
          var re = _p();
          L(() => ve(re, "aria-label", `Search ${e(m).title ?? ""}`)), Z("keydown", re, b), go(re, () => e(u), (ye) => _(u, ye)), w(X, re);
        };
        K(q, (X) => {
          e(m).options.length > o && X(ne);
        });
      }
      var le = v(q, 2);
      Et(
        le,
        21,
        () => e(p),
        (X) => X.value,
        (X, re) => {
          const ye = /* @__PURE__ */ W(() => fp(e(m), r(), e(re).value));
          var H = wp();
          let G;
          var $ = f(H), J = v($, 2), he = f(J), ke = v(J, 2);
          {
            var de = (ie) => {
              var _e = bp(), We = f(_e);
              L((ge) => C(We, ge), [() => pt(e(re).count)]), w(ie, _e);
            };
            K(ke, (ie) => {
              e(re).count !== null && ie(de);
            });
          }
          L(() => {
            G = Ke(H, 1, "item", null, G, { on: e(ye) }), ve(H, "role", e(m).one ? "radio" : "checkbox"), ve(H, "aria-checked", e(ye)), ve(H, "title", e(re).label), Ke($, 1, ll(e(m).one ? "tickmark" : "box")), C(he, e(re).label);
          }), Z("click", H, () => s()(e(m).name, hp(e(m), r(), e(re).value))), w(X, H);
        },
        (X) => {
          var re = yp(), ye = f(re);
          L((H) => C(ye, H), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), w(X, re);
        }
      ), L(() => {
        ve(I, "aria-label", e(m).title), C(j, e(m).title), ve(le, "role", e(m).one ? "radiogroup" : null), ve(le, "aria-label", e(m).one ? e(m).title : null);
      }), w(z, I);
    };
    K(S, (z) => {
      e(m) && z(A);
    });
  }
  w(n, g), jt();
}
Wt(["click", "keydown"]);
const Md = "photolib.mix";
function Sp(n, t) {
  return n[t.name] ?? t.start;
}
function Mp(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Ed(n) {
  return Object.keys(n).length > 0;
}
function vc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function gc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function Ep(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function Tp() {
  try {
    const n = JSON.parse(localStorage.getItem(Md) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Ap(n) {
  try {
    localStorage.setItem(Md, JSON.stringify(n));
  } catch {
  }
  return n;
}
var Rp = /* @__PURE__ */ M('<button class="link">Reset</button>'), Pp = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), zp = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Op = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Td(n, t) {
  Ft(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Q(Gt({ ...r() }));
  const l = cd((k) => s()(k), 220);
  Hh(() => l.now(Hi(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((k) => k.sliders));
  function c(k, S) {
    _(o, Mp(e(o), k, S), !0), l(Hi(e(o)));
  }
  function u(k) {
    _(o, k, !0), l.now(k);
  }
  var d = Op(), m = f(d), h = v(f(m), 2), p = v(h, 2);
  {
    var x = (k) => {
      var S = Rp();
      Z("click", S, () => u({})), w(k, S);
    }, b = /* @__PURE__ */ W(() => Ed(e(o)));
    K(p, (k) => {
      e(b) && k(x);
    });
  }
  var g = v(m, 2);
  Et(g, 21, a, (k) => k.title, (k, S) => {
    var A = zp(), z = f(A), I = f(z), T = v(z, 2);
    Et(T, 17, () => e(S).sliders, (P) => P.name, (P, j) => {
      const D = /* @__PURE__ */ W(() => Sp(e(o), e(j)));
      var O = Pp();
      let N;
      var B = f(O), U = f(B), q = v(B, 2);
      let ne;
      var le = f(q);
      L(
        (X) => {
          ve(O, "title", e(j).about), N = Ke(O, 1, "svelte-1t49skv", null, N, { moved: e(j).name in e(o) }), C(U, e(j).label), ne = Xt(q, "", ne, { "--at": (e(D) + 100) / 200 }), fr(le, e(D)), ve(le, "aria-label", e(j).label), ve(le, "aria-valuetext", X);
        },
        [
          () => e(D) === 0 ? "Not counted" : `${Math.abs(e(D))}% ${e(D) < 0 ? "less" : "more"}`
        ]
      ), Z("input", le, (X) => c(e(j), X.currentTarget.valueAsNumber)), Z("dblclick", le, () => c(e(j), e(j).start)), w(P, O);
    }), L(() => C(I, e(S).title)), w(k, A);
  }), Z("click", h, () => u(Ep(e(i)))), w(n, d), jt();
}
Wt(["click", "input", "dblclick"]);
var Lp = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function $s(n, t) {
  Ft(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ Q(null);
  wn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Lp();
  let o;
  var l = f(s);
  ko(l, () => t.children), Kn(s, (i) => _(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), L(() => {
    ve(s, "aria-label", t.label), o = Xt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    dl?.apply(this, i);
  }), xa(1, s, () => Vo, () => ({ duration: 180 })), xa(2, s, () => Vo, () => ({ duration: 110 })), w(n, s), jt();
}
Wt(["keydown"]);
var Cp = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Np = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Ip = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Dp = /* @__PURE__ */ M("<!> <!>", 1), Fp = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), jp = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Ad(n, t) {
  Ft(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Q(null);
  function u(A) {
    const z = { ...t.stacking, ...A };
    r().photos > 0 ? _(c, z, !0) : o()(z);
  }
  function d(A) {
    A !== e(i) && u({ level: A === a().default ? null : A });
  }
  var m = jp(), h = f(m), p = v(f(h), 2);
  let x;
  var b = v(h, 2);
  {
    var g = (A) => {
      var z = Dp(), I = Je(z);
      {
        var T = (D) => {
          var O = Np(), N = v(f(O), 2);
          Et(N, 21, () => e(l), (q) => q.value, (q, ne) => {
            var le = Cp();
            let X;
            var re = f(le);
            L(() => {
              X = Ke(le, 1, "segment", null, X, { on: e(ne).value === e(i) }), ve(le, "aria-checked", e(ne).value === e(i)), C(re, e(ne).label);
            }), Z("click", le, () => d(e(ne).value)), w(q, le);
          });
          var B = v(N, 2), U = f(B);
          L((q) => C(U, q), [
            () => e(l).find((q) => q.value === e(i))?.hint ?? ""
          ]), w(D, O);
        };
        K(I, (D) => {
          e(l).length && D(T);
        });
      }
      var P = v(I, 2);
      {
        var j = (D) => {
          var O = Ip();
          w(D, O);
        };
        K(P, (D) => {
          s() && D(j);
        });
      }
      w(A, z);
    };
    K(b, (A) => {
      t.stacking.on && A(g);
    });
  }
  var k = v(b, 2);
  {
    var S = (A) => {
      var z = Fp(), I = f(z), T = f(I), P = v(I, 2), j = f(P), D = v(j, 2);
      L(
        (O) => C(T, `This clears your selection of ${O ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => pt(r().photos)]
      ), Z("click", j, () => _(c, null)), Z("click", D, () => {
        const O = e(c);
        _(c, null), o()(O);
      }), w(A, z);
    };
    K(k, (A) => {
      e(c) && A(S);
    });
  }
  L(() => {
    ve(h, "aria-checked", t.stacking.on), x = Ke(p, 1, "switch", null, x, { on: t.stacking.on });
  }), Z("click", h, () => u({ on: !t.stacking.on })), w(n, m), jt();
}
Wt(["click"]);
var Bp = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), Hp = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), qp = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Rd(n, t) {
  Ft(t, !0);
  let a = se(t, "disabled", 3, !1);
  var r = qp(), s = v(f(r), 2);
  Et(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = Hp(), c = f(i);
    {
      var u = (x) => {
        var b = Bp();
        L(() => ve(b, "src", `/f/${e(l).face ?? ""}`)), w(x, b);
      };
      K(c, (x) => {
        e(l).face && x(u);
      });
    }
    var d = v(c, 2), m = f(d), h = v(d, 2), p = f(h);
    L(
      (x) => {
        i.disabled = a(), C(m, `Not ${e(l).name ?? ""}`), C(p, `${x ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => pt(e(l).photos)]
    ), Z("click", i, () => t.onnot(e(l))), w(o, i);
  }), w(n, r), jt();
}
Wt(["click"]);
var Wp = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function Yp(n, t) {
  Ft(t, !0);
  let a = se(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ Q(null);
  const o = /* @__PURE__ */ W(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  wn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = Wp();
  let i;
  var c = f(l);
  Rd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Kn(l, (u) => _(s, u), () => e(s)), Rn(l, (u) => Pn?.(u)), L(() => i = Xt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), Z("keydown", l, function(...u) {
    dl?.apply(this, u);
  }), xa(1, l, () => Ds, () => ({ duration: 160 })), xa(2, l, () => Ds, () => ({ duration: 100 })), w(n, l), jt();
}
Wt(["keydown"]);
const Ln = 4, Ws = 220, Pd = 380, Zo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, pc = 384, Up = 0.9;
function Kp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= pc ? !1 : Math.max(t, a) * r >= pc * Up;
}
const Gp = 3;
function zd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Zo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function hl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Oi = 28, ni = 34, Xp = 24, Qo = 28, Od = 14, mc = 6, Vp = 2, Jp = 0.375, Zp = 0.95, Qp = 2e-3, $p = 0.01, e1 = 0.12, t1 = 960, n1 = 0.02, a1 = 800, r1 = 640, s1 = 1.5, o1 = 3, l1 = [1, 0.9, 0.8, 0.7], Ld = 76, _c = 48, Yn = (n) => n.t ?? 0;
function ai(n, t, a) {
  return t === 0 || Yn(n[t]) !== Yn(n[t - 1]) ? !0 : Ir(n, t, a) !== Ir(n, t - 1, a);
}
const Li = 8;
function Ir(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Li && s < n.length && Yn(n[s]) === Yn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const bc = 2 ** 20;
function i1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Yn(n[t]) !== Yn(n[t - 1]);
  let d = s && t > 0 && !u ? Ir(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const p = Math.round(hl(n[h]) * bc) / bc, x = s ? Ir(n, h, s) : d;
    l[h - t + 1] = l[h - t] + p, i[h - t + 1] = i[h - t] + p * zd(r, n[h]), c[h - t + 1] = c[h - t] + (x === d ? 0 : 1), d = x;
  }
  const m = (h, p) => c[p - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, p) => l[p - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: m,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => m(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, p) {
      const x = m(h + 1, p), b = o ? (Qo + Ln) * m(h, p) + Od * x : (Oi - Ln) * x;
      return (a - Ln * (p - h - 1) - b + i[p - t] - i[h - t]) / (l[p - t] - l[h - t]);
    }
  };
}
function c1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, g; b < t; b = g) {
    for (g = b + 1; g < t && !l(g); ) g++;
    (s || !l(b) || o(b, g) < a * Zp) && u.fill(1, b - n, g - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, m = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), p = new Uint8Array(c + 1);
  m[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const g = b === t ? r : l(b), k = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== k || k && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const A = o(S, b);
      let z = Math.log(A / a) ** 2;
      if (A < a && z >= m[b - n]) break;
      let I = 0;
      if (A > a) {
        const P = Qp + (g ? $p : e1) * (1 - a / A);
        b === t && !r ? z = 0 : !s && P < z && ([z, I] = [P, 1]);
      }
      s && !l(S) && i(S + 1, b) && (z += n1);
      const T = m[S - n] + z;
      T < m[b - n] && (m[b - n] = T, h[b - n] = S, p[b - n] = I);
    }
  }
  const x = [];
  for (let b = t; b > n; b = x[0].from) {
    const g = h[b - n];
    x.unshift({ from: g, to: b, height: o(g, b), short: p[b - n] === 1 });
  }
  return x;
}
function u1(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Li, d = i1(n, t, a, o, l, i), m = a <= r1 && c >= Pd, h = m ? a * s1 : c / (1 + Jp * c / a), p = m ? a * o1 : a1, x = a <= t1;
  let b = t, g = t;
  for (; b < u; ) {
    for (; g < u && d.wide(b, g) * h < a * mc; ) g++;
    const k = d.wide(b, g) * h < a * mc;
    if (k && !r) break;
    const S = c1(b, g, h, k, x, d);
    k || (S.length = Math.max(1, S.length - Vp));
    for (const A of S) {
      const z = A.short || A.height > p;
      s(A.from, A.to, Math.round(z ? h : A.height), z), b = A.to;
    }
  }
  return b;
}
function Fo(n, t, a, r, s, o, l = null, i = !1, c = Ws) {
  for (; ; ) {
    const u = a < t.length ? Yn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Yn(t[d]) === u; ) d++;
    const m = d < t.length, h = m ? t.slice(0, d) : t;
    if (a = d1(n, h, a, r, m || s, o, l, i, c * l1[u]), !m) return a;
  }
}
function d1(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + Ln : 0;
  return u1(t, a, r, s, (h, p, x, b = !1) => {
    const g = [];
    for (let z = h; l && z < p; z++) {
      if (!ai(t, z, l)) continue;
      const I = Ir(t, z, l), P = z === 0 || Yn(t[z]) !== Yn(t[z - 1]) ? void 0 : Ir(t, z - 1, l);
      g.push({ at: z, day: I, month: P === void 0 || I?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const k = Yn(t[h]), S = k > 0 && (h === 0 || Yn(t[h - 1]) !== k), A = (g.length && !i ? ni + (h > 0 && !S ? Xp : 0) : 0) + (S ? Ld : 0);
    n.push({ top: d + A, height: x, from: h, to: p, lead: A, loose: b, days: g, beside: i, part: S ? k : 0 }), d += A + x + Ln;
  }, o, l, i, c);
}
function pr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Qo + Ln + (l > n.from ? Od : 0) : l > n.from && (o += Oi - Ln));
    const i = zd(r, t[l]), c = Math.round(hl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Ln;
  }
  return s;
}
function Ml(n, t, a, r) {
  const s = f1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Ld - _c;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: _c }, ...s];
}
function f1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = pr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Ln - Qo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Qo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Oi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - ni, height: ni };
  });
}
function h1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function oo(n, t) {
  return Zo[n] ? h1(t, Zo[n].steps.length) : [];
}
function Ci(n, t, a, r) {
  const { steps: s, lean: o } = Zo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, m = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: m(i), open: m(i + Gp * (u + 1) / t) };
  });
}
function El(n, t, a, r, s) {
  const o = Xn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of pr(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Xn(n, t, a) {
  if (!n.length) return null;
  let r = 0, s = n.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    n[l].top + n[l].height < t ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = n.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    n[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const js = [95, 125, 165, Ws, 290, Pd], Ni = js.flatMap((n, t) => t ? [Math.round(Math.sqrt(js[t - 1] * n)), n] : [n]);
function Ps(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ni.reduce((a, r) => t(r) < t(a) ? r : a);
}
const mo = js[0], Ii = js[js.length - 1], Cd = "photos.zoom";
function uo(n, t, a = js) {
  const r = Ps(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Nd(n) {
  return 100 * Math.log(n / mo) / Math.log(Ii / mo);
}
function Id(n) {
  return Math.round(mo * (Ii / mo) ** (n / 100));
}
function v1() {
  const n = Number(localStorage.getItem(Cd));
  return n >= mo && n <= Ii ? n : Ws;
}
function g1(n) {
  return localStorage.setItem(Cd, String(n)), n;
}
var p1 = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), m1 = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function wc(n, t) {
  Ft(t, !0);
  const a = (m, h = $t, p = $t, x = $t, b = $t, g = $t, k = $t, S = $t, A = $t) => {
    const z = /* @__PURE__ */ W(() => uo(t.size, h()));
    var I = p1(), T = f(I), P = f(T);
    L(() => {
      ve(I, "title", x()), ve(I, "aria-label", p()), ve(I, "aria-disabled", e(z) === null), ve(P, "x", b()), ve(P, "y", g()), ve(P, "width", k()), ve(P, "height", S()), ve(P, "rx", A());
    }), Z("click", I, () => e(z) !== null && t.onzoom(e(z))), w(m, I);
  }, r = /* @__PURE__ */ W(() => Nd(t.size));
  function s(m) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[m.key];
    if (!h) return;
    m.preventDefault();
    const p = uo(t.size, h, Ni);
    p !== null && t.onzoom(p);
  }
  var o = m1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), L(
    (m) => {
      c = Xt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${m ?? ""} pixels tall`), fr(u, e(r));
    },
    [() => Ps(t.size)]
  ), Z("keydown", u, s), Z("input", u, (m) => t.onzoom(Id(m.currentTarget.valueAsNumber))), w(n, o), jt();
}
Wt(["click", "keydown", "input"]);
var _1 = /* @__PURE__ */ M('<span class="badge"> </span>'), b1 = /* @__PURE__ */ M("Filters<!>", 1), w1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), y1 = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), x1 = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), k1 = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), S1 = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), M1 = /* @__PURE__ */ M("<div><!> <!></div>"), E1 = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), T1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), A1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), R1 = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), P1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), z1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button>'), O1 = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), L1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), C1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), N1 = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), I1 = /* @__PURE__ */ M("<button>Stack these</button>"), D1 = /* @__PURE__ */ M('<button class="menu go"> </button>'), F1 = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), j1 = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), B1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), H1 = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), q1 = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), W1 = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Y1 = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function U1(n, t) {
  Ft(t, !0);
  const a = (Ce, ht = $t, Nt) => {
    let Rt = /* @__PURE__ */ bo(() => ci(Nt?.(), !1));
    var kt = w1();
    let xe;
    var Oe = f(kt);
    {
      var Ue = (et) => {
        var bt = fn();
        L(() => C(bt, e(We))), w(et, bt);
      }, Pe = (et) => {
        var bt = fn("Style");
        w(et, bt);
      }, rt = (et) => {
        var bt = b1(), Bt = v(Je(bt));
        {
          var Dt = (xt) => {
            var zt = _1(), Ht = f(zt);
            L(() => C(Ht, e(ge))), w(xt, zt);
          };
          K(Bt, (xt) => {
            e(ge) && xt(Dt);
          });
        }
        w(et, bt);
      }, it = (et) => {
        var bt = fn();
        L(() => C(bt, i().on ? "Stacks" : "Stacks off")), w(et, bt);
      };
      K(Oe, (et) => {
        ht() === "sort" ? et(Ue) : ht() === "mix" ? et(Pe, 1) : ht() === "filters" ? et(rt, 2) : et(it, -1);
      });
    }
    L(() => {
      xe = Ke(kt, 1, "menu svelte-zne36e", null, xe, { open: e(G) === ht(), on: e(Rt) }), ve(kt, "aria-expanded", e(G) === ht());
    }), Z("click", kt, (et) => Qe(ht(), et)), w(Ce, kt);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), u = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), m = se(t, "loading", 3, !1), h = se(t, "day", 3, null), p = se(t, "selecting", 3, !1), x = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = se(t, "onfilter", 3, () => {
  }), g = se(t, "onsort", 3, () => {
  }), k = se(t, "mixes", 3, null), S = se(t, "mix", 19, () => ({})), A = se(t, "onmix", 3, () => {
  }), z = se(t, "ondates", 3, () => {
  }), I = se(t, "onstack", 3, () => {
  }), T = se(t, "onzoom", 3, () => {
  }), P = se(t, "onclear", 3, () => {
  }), j = se(t, "onday", 3, () => {
  }), D = se(t, "onleaveday", 3, () => {
  }), O = se(t, "onselecting", 3, () => {
  }), N = se(t, "oncopy", 3, () => {
  }), B = se(t, "ondeselect", 3, () => {
  }), U = se(t, "onstackthese", 3, null), q = se(t, "ontakeout", 3, null), ne = se(t, "seeingOut", 3, !1), le = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), X = se(t, "onnot", 3, () => {
  }), re = se(t, "fixing", 3, !1), ye = se(t, "ontriage", 3, () => {
  }), H = se(t, "onsignout", 3, null), G = /* @__PURE__ */ Q(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), $ = /* @__PURE__ */ Q(null), J = /* @__PURE__ */ Q(0), he = /* @__PURE__ */ Q(null);
  const ke = /* @__PURE__ */ W(() => u() ?? c()), de = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), ie = /* @__PURE__ */ W(() => xd(r(), s())), _e = /* @__PURE__ */ W(() => r()?.sorts ?? []), We = /* @__PURE__ */ W(() => e(_e).find((Ce) => Ce.value === o())?.label ?? o()), ge = /* @__PURE__ */ W(() => Object.values(s()).reduce((Ce, ht) => Ce + ht.length, 0)), Ae = /* @__PURE__ */ W(() => kd(e(ie), s()));
  function ce(Ce) {
    b()(Ce.dimension, s()[Ce.dimension].filter((ht) => ht !== Ce.value));
  }
  let we = /* @__PURE__ */ Q(!1);
  const Ze = /* @__PURE__ */ W(() => e(G) === "filters" ? e(we) : e(Ae).length > 0), tt = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ge = /* @__PURE__ */ W(() => Math.min(tt[e(G)] ?? 0, e(J))), Ne = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(he)?.offsetLeft ?? 0) - 13, e(J) - e(Ge))));
  function Qe(Ce, ht) {
    _(he, ht.currentTarget, !0), _(we, e(Ae).length > 0), _(G, e(G) === Ce ? "" : Ce, !0);
  }
  function Me() {
    _(G, ""), e(he)?.focus({ preventScroll: !0 });
  }
  function Xe(Ce) {
    Ce.key === "Escape" && e(G) && Me();
  }
  let ot = /* @__PURE__ */ Q(
    0
    // of the button the list of who is selected stands over
  );
  function wt(Ce) {
    const { left: ht, width: Nt } = Ce.currentTarget.getBoundingClientRect();
    _(ot, ht + Nt / 2), Qe("who", Ce);
  }
  function Ie(Ce) {
    _(G, ""), X()(Ce);
  }
  function Ve(Ce) {
    e(G) && !Ce.target.closest(".popover, [aria-haspopup]") && _(G, "");
  }
  function fe(Ce) {
    e(G) && !Ce.target.closest(".popover, [aria-haspopup]") && _(G, "");
  }
  Pt(() => {
    h()?.day, _(G, "");
  }), wn(() => {
    const Ce = new ResizeObserver(([ht]) => {
      const Nt = Math.round(ht.borderBoxSize?.[0]?.blockSize ?? ht.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Nt + "px");
    });
    return Ce.observe(e($)), () => {
      Ce.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var me = Y1();
  Ct("keydown", pn, Xe), Ct("pointerdown", pn, Ve), Ct("focusin", pn, fe);
  var Ee = Je(me), Fe = f(Ee), at = f(Fe);
  let vt;
  var At = f(at), oe = f(At), ee = f(oe), Te = v(oe, 2), De = f(Te), ct = v(Te, 2);
  {
    var yt = (Ce) => {
      var ht = y1(), Nt = v(Je(ht), 2), Rt = f(Nt), kt = v(Nt, 2), xe = f(kt);
      L(
        (Oe) => {
          C(Rt, Oe), C(xe, e(de) === 1 ? "stack" : "stacks");
        },
        [() => pt(e(de))]
      ), w(Ce, ht);
    };
    K(ct, (Ce) => {
      e(de) && Ce(yt);
    });
  }
  Rn(at, (Ce) => Pn?.(Ce));
  var He = v(Fe, 2), Le = f(He);
  let ut;
  var gt = f(Le);
  {
    var St = (Ce) => {
      var ht = x1(), Nt = Je(ht), Rt = f(Nt), kt = v(Nt, 2), xe = f(kt), Oe = v(xe, 2), Ue = f(Oe), Pe = v(Oe, 2), rt = v(kt, 2), it = f(rt);
      a(it, () => "stacks", () => !i().on);
      var et = v(it, 2);
      wc(et, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var bt = v(et, 2);
      ti(bt, {}), L(
        (Bt, Dt, xt) => {
          ve(xe, "title", Bt), xe.disabled = !h().previous, C(Ue, Dt), ve(Pe, "title", xt), Pe.disabled = !h().next;
        },
        [
          () => h().previous ? gr(h().previous) : "No earlier photos",
          () => gr(h().day),
          () => h().next ? gr(h().next) : "No later photos"
        ]
      ), Z("click", Rt, () => D()()), Z("click", xe, () => j()(h().previous)), Z("click", Pe, () => j()(h().next)), w(Ce, ht);
    }, ft = (Ce) => {
      var ht = E1(), Nt = Je(ht), Rt = f(Nt);
      a(Rt, () => "sort");
      var kt = v(Rt, 2);
      {
        var xe = (Ht) => {
          {
            let qt = /* @__PURE__ */ W(() => Ed(S()));
            a(Ht, () => "mix", () => e(qt));
          }
        };
        K(kt, (Ht) => {
          k() && Ht(xe);
        });
      }
      var Oe = v(kt, 2);
      a(Oe, () => "filters", () => e(ge) > 0);
      var Ue = v(Oe, 2);
      a(Ue, () => "stacks", () => !i().on);
      var Pe = v(Ue, 2);
      let rt;
      var it = v(Pe, 2);
      {
        var et = (Ht) => {
          var qt = M1();
          let xn;
          var kn = f(qt);
          Et(kn, 17, () => e(Ae), (Vt) => Vt.dimension + " " + Vt.value, (Vt, Zt) => {
            var Sn = k1(), qa = f(Sn), un = f(qa);
            L(() => {
              ve(Sn, "title", `${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), ve(Sn, "aria-label", `Remove ${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), C(un, e(Zt).label);
            }), Z("click", Sn, () => ce(e(Zt))), w(Vt, Sn);
          });
          var Zn = v(kn, 2);
          {
            var Dn = (Vt) => {
              var Zt = S1();
              Z("click", Zt, () => P()()), w(Vt, Zt);
            };
            K(Zn, (Vt) => {
              e(Ae).length > 1 && Vt(Dn);
            });
          }
          L(() => xn = Ke(qt, 1, "chips svelte-zne36e", null, xn, { waiting: !e(Ze) })), w(Ht, qt);
        };
        K(it, (Ht) => {
          (e(Ae).length || e(Ze)) && Ht(et);
        });
      }
      var bt = v(Nt, 2), Bt = f(bt);
      wc(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Dt = v(Bt, 2);
      ti(Dt, {});
      var xt = v(Dt, 2);
      let zt;
      L(() => {
        rt = Ke(Pe, 1, "menu svelte-zne36e", null, rt, { on: p() }), ve(Pe, "aria-checked", p()), zt = Ke(xt, 1, "menu round svelte-zne36e", null, zt, { open: e(G) === "more" }), ve(xt, "aria-expanded", e(G) === "more");
      }), Z("click", Pe, () => O()(!p())), Z("click", xt, (Ht) => Qe("more", Ht)), w(Ce, ht);
    };
    K(gt, (Ce) => {
      h() ? Ce(St) : Ce(ft, -1);
    });
  }
  Rn(Le, (Ce) => Pn?.(Ce));
  var V = v(Le, 2);
  {
    var be = (Ce) => {
      $s(Ce, {
        label: "Sort",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          var Rt = P1(), kt = Je(Rt);
          Et(kt, 23, () => e(_e), (Ue) => Ue.value, (Ue, Pe, rt) => {
            var it = T1();
            let et;
            var bt = f(it), Bt = f(bt);
            L(() => {
              et = Ke(it, 1, "item svelte-zne36e", null, et, {
                pair: e(rt) > 0 && e(rt) % 2 === 0,
                on: e(Pe).value === o()
              }), ve(it, "aria-checked", e(Pe).value === o()), ve(it, "data-current", e(Pe).value === o()), C(Bt, e(Pe).label);
            }), Z("click", it, () => {
              g()(e(Pe).value), Me();
            }), w(Ue, it);
          });
          var xe = v(kt, 2);
          {
            var Oe = (Ue) => {
              var Pe = R1(), rt = v(f(Pe), 2);
              Et(rt, 21, () => Si, (it) => it.value, (it, et) => {
                var bt = A1();
                let Bt;
                var Dt = f(bt);
                L(() => {
                  Bt = Ke(bt, 1, "segment", null, Bt, { on: e(et).value === l() }), ve(bt, "aria-checked", e(et).value === l()), C(Dt, e(et).label);
                }), Z("click", bt, () => z()(e(et).value)), w(it, bt);
              }), w(Ue, Pe);
            };
            K(xe, (Ue) => {
              l() !== null && Ue(Oe);
            });
          }
          w(ht, Rt);
        },
        $$slots: { default: !0 }
      });
    }, Be = (Ce) => {
      $s(Ce, {
        label: "Style",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          Td(ht, {
            get groups() {
              return k();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, $e = (Ce) => {
      $s(Ce, {
        label: "Filters",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          Sd(ht, {
            get dimensions() {
              return e(ie);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return b();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, mt = (Ce) => {
      $s(Ce, {
        label: "Stacks",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          {
            let Rt = /* @__PURE__ */ W(() => r()?.stacking), kt = /* @__PURE__ */ W(() => !m() && c() !== null && c() === u());
            Ad(ht, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Rt);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(kt);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, _t = (Ce) => {
      $s(Ce, {
        label: "More",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          var Rt = C1(), kt = f(Rt);
          {
            var xe = (Ue) => {
              var Pe = O1(), rt = Je(Pe);
              {
                var it = (bt) => {
                  var Bt = z1();
                  Z("click", Bt, () => location.assign("/people")), w(bt, Bt);
                };
                K(rt, (bt) => {
                  ro && bt(it);
                });
              }
              var et = v(rt, 2);
              Z("click", et, () => H()()), w(Ue, Pe);
            }, Oe = (Ue) => {
              var Pe = L1(), rt = Je(Pe), it = v(rt, 2), et = v(it, 2), bt = v(et, 2);
              Z("click", rt, () => location.assign("/add")), Z("click", it, () => location.assign("/people")), Z("click", et, () => ye()()), Z("click", bt, () => location.assign("/out")), w(Ue, Pe);
            };
            K(kt, (Ue) => {
              H() ? Ue(xe) : Ue(Oe, -1);
            });
          }
          w(ht, Rt);
        },
        $$slots: { default: !0 }
      });
    };
    K(V, (Ce) => {
      e(G) === "sort" ? Ce(be) : e(G) === "mix" && k() ? Ce(Be, 1) : e(G) === "filters" ? Ce($e, 2) : e(G) === "stacks" ? Ce(mt, 3) : e(G) === "more" && Ce(_t, 4);
    });
  }
  Kn(Ee, (Ce) => _($, Ce), () => e($));
  var lt = v(Ee, 2);
  {
    var Tt = (Ce) => {
      var ht = W1(), Nt = Je(ht), Rt = f(Nt);
      {
        var kt = (Pe) => {
          var rt = H1(), it = Je(rt), et = f(it), bt = f(et), Bt = v(et, 2), Dt = f(Bt), xt = v(Bt, 2);
          {
            var zt = (un) => {
              var en = N1(), tn = v(Je(en), 2), ta = f(tn), na = v(tn, 2), mn = f(na);
              L(
                (la) => {
                  C(ta, la), C(mn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => pt(x().stacks)]
              ), w(un, en);
            };
            K(xt, (un) => {
              x().stacks && un(zt);
            });
          }
          var Ht = v(it, 2);
          {
            var qt = (un) => {
              var en = I1();
              let tn;
              L(() => {
                tn = Ke(en, 1, "menu", null, tn, { go: !le().theirs }), en.disabled = re();
              }), Z("click", en, () => U()()), w(un, en);
            };
            K(Ht, (un) => {
              U() && un(qt);
            });
          }
          var xn = v(Ht, 2);
          {
            var kn = (un) => {
              var en = D1(), tn = f(en);
              L(() => {
                en.disabled = re(), C(tn, ne() ? "Put back" : "Take out");
              }), Z("click", en, () => q()()), w(un, en);
            };
            K(xn, (un) => {
              q() && un(kn);
            });
          }
          var Zn = v(xn, 2);
          {
            var Dn = (un) => {
              const en = /* @__PURE__ */ W(() => {
                const { name: Gn, photos: je } = le().one;
                return { name: Gn, photos: je };
              });
              var tn = j1();
              let ta;
              var na = f(tn), mn = f(na), la = v(na, 2);
              {
                var tr = (Gn) => {
                  var je = F1(), ga = f(je);
                  L((Dr) => C(ga, `in ${Dr ?? ""}`), [() => pt(e(en).photos)]), w(Gn, je);
                };
                K(la, (Gn) => {
                  e(en).photos < x().photos && Gn(tr);
                });
              }
              L(() => {
                ta = Ke(tn, 1, "menu not svelte-zne36e", null, ta, { go: le().theirs }), tn.disabled = re(), ve(tn, "title", `${e(en).name ?? ""} is in none of the selected photos`), C(mn, `Not ${e(en).name ?? ""}`);
              }), Z("click", tn, () => Ie(le().one)), w(un, tn);
            };
            K(Zn, (un) => {
              le().one && un(Dn);
            });
          }
          var Vt = v(Zn, 2);
          {
            var Zt = (un) => {
              var en = B1();
              let tn;
              var ta = f(en);
              {
                var na = (mn) => {
                  var la = fn("Wrong person");
                  w(mn, la);
                };
                K(ta, (mn) => {
                  le().one || mn(na);
                });
              }
              L(() => {
                tn = Ke(en, 1, "menu svelte-zne36e", null, tn, { round: le().one, open: e(G) === "who" }), en.disabled = re(), ve(en, "aria-label", le().one ? "Somebody else who is not in these" : null), ve(en, "aria-expanded", e(G) === "who");
              }), Z("click", en, wt), w(un, en);
            };
            K(Vt, (un) => {
              le().all.length > 1 && un(Zt);
            });
          }
          var Sn = v(Vt, 2), qa = v(Sn, 2);
          L(
            (un) => {
              C(bt, un), C(Dt, x().photos === 1 ? "photo" : "photos");
            },
            [() => pt(x().photos)]
          ), Z("click", Sn, () => N()()), Z("click", qa, () => B()()), w(Pe, rt);
        }, xe = (Pe) => {
          var rt = q1(), it = v(Je(rt), 2);
          Z("click", it, () => O()(!1)), w(Pe, rt);
        };
        K(Rt, (Pe) => {
          x().photos ? Pe(kt) : Pe(xe, -1);
        });
      }
      Rn(Nt, (Pe) => Pn?.(Pe));
      var Oe = v(Nt, 2);
      {
        var Ue = (Pe) => {
          Yp(Pe, {
            get x() {
              return e(ot);
            },
            get people() {
              return le().all;
            },
            get disabled() {
              return re();
            },
            onnot: Ie
          });
        };
        K(Oe, (Pe) => {
          e(G) === "who" && le().all.length && Pe(Ue);
        });
      }
      xa(1, Nt, () => Ds, () => ({ duration: 180 })), xa(2, Nt, () => Ds, () => ({ duration: 120 })), w(Ce, ht);
    };
    K(lt, (Ce) => {
      p() && !h() && Ce(Tt);
    });
  }
  L(
    (Ce) => {
      vt = Ke(at, 1, "glass lifts tally svelte-zne36e", null, vt, { paired: i().on, loading: m() }), ve(at, "aria-busy", m()), C(ee, Ce), C(De, e(ke) === 1 ? "photo" : "photos"), ut = Ke(Le, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ze) });
    },
    [() => e(ke) === null ? "…" : pt(e(ke))]
  ), Nr(He, "clientWidth", (Ce) => _(J, Ce)), w(n, me), jt();
}
Wt(["click"]);
function K1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function G1(n, { delay: t = 0, duration: a = 400, easing: r = K1, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), m = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * m}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * p}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * b}px;border-${u[1]}-width: ${k * g}px;min-${i}: 0`
  };
}
var X1 = /* @__PURE__ */ Jn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function os(n, t) {
  const a = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    person: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.8 20a7.2 7.2 0 0 1 14.4 0",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    keep: "M8.5 3.5h7a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM12 8v6.4M12 14.4l-2.4-2.4M12 14.4l2.4-2.4",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = X1(), s = f(r);
  L(() => ve(s, "d", a[t.name])), w(n, r);
}
var V1 = /* @__PURE__ */ M('<span class="n"> </span>'), J1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Z1 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Q1 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), $1 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function em(n, t) {
  Ft(t, !0), wn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [il]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ W(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((h) => {
      const [p, x] = a[h.edge] ?? [`Up to ${h.edge} pixels`, "To zoom in further"];
      return { ...h, name: p, hint: x };
    })
  ]), s = /* @__PURE__ */ W(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ W(() => `${ea(t.keeping.done)} of ${ea(t.keeping.total)}`), l = /* @__PURE__ */ W(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ W(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = $1(), u = f(c);
  Et(u, 21, () => e(r), (h) => h.edge, (h, p) => {
    var x = J1();
    let b;
    var g = f(x), k = f(g), S = v(k), A = f(S), z = v(g, 2);
    {
      var I = (T) => {
        var P = V1(), j = f(P);
        L((D) => C(j, D), [() => ea(e(p).bytes)]), w(T, P);
      };
      K(z, (T) => {
        e(p).bytes && T(I);
      });
    }
    L(() => {
      b = Ke(x, 1, "item svelte-1rx2grp", null, b, { on: e(p).edge === t.keeping.level }), ve(x, "aria-checked", e(p).edge === t.keeping.level), C(k, e(p).name), C(A, e(p).hint);
    }), Z("click", x, () => e(p).edge !== t.keeping.level && t.onkeep(e(p).edge)), w(h, x);
  });
  var d = v(u, 2);
  {
    var m = (h) => {
      var p = Q1(), x = f(p);
      {
        var b = (S) => {
          var A = Z1(), z = f(A);
          let I;
          L(() => I = Xt(z, "", I, { width: `${e(s) * 100}%` })), w(S, A);
        };
        K(x, (S) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && S(b);
        });
      }
      var g = v(x, 2), k = f(g);
      L(() => C(k, e(i))), w(h, p);
    };
    K(d, (h) => {
      t.keeping.level && e(i) && h(m);
    });
  }
  w(n, c), jt();
}
Wt(["click"]);
var tm = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Vr(n, t) {
  Ft(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ Q(null);
  wn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (m) => {
        const h = (1 - m) ** 3;
        return `opacity: ${Math.min(1, m * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = tm();
  let l;
  var i = f(o);
  ko(i, () => t.children), Kn(o, (c) => _(r, c), () => e(r)), Rn(o, (c) => Pn?.(c)), L(() => {
    l = Ke(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), Z("keydown", o, function(...c) {
    dl?.apply(this, c);
  }), xa(1, o, () => s, () => ({ duration: 240 })), xa(2, o, () => s, () => ({ duration: 120 })), w(n, o), jt();
}
Wt(["keydown"]);
var nm = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function am(n, t) {
  Ft(t, !0);
  let a = /* @__PURE__ */ Q(!1);
  const r = /* @__PURE__ */ W(() => Nd(t.size) / 100);
  function s(b) {
    const g = uo(t.size, b);
    g !== null && t.onzoom(g);
  }
  function o(b) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    g && (b.preventDefault(), b.stopPropagation(), s(g));
  }
  var l = nm();
  let i, c;
  var u = f(l), d = f(u);
  os(d, { name: "smaller" });
  var m = v(u, 2), h = v(f(m), 4), p = v(m, 2), x = f(p);
  os(x, { name: "larger" }), L(
    (b, g) => {
      i = Ke(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Xt(l, "", c, { "--at": e(r) }), u.disabled = b, ve(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), fr(h, e(r) * 100), p.disabled = g;
    },
    [
      () => uo(t.size, -1) === null,
      () => uo(t.size, 1) === null
    ]
  ), Z("click", u, () => s(-1)), Z("input", h, (b) => t.onzoom(Id(b.currentTarget.valueAsNumber))), Z("keydown", h, o), Z("pointerdown", h, () => _(a, !0)), Z("pointerup", h, () => _(a, !1)), Ct("pointercancel", h, () => _(a, !1)), Z("change", h, () => _(a, !1)), Z("click", p, () => s(1)), w(n, l), jt();
}
Wt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ms = (n, t = $t, a = $t, r = $t, s) => {
  let o = /* @__PURE__ */ bo(() => ci(s?.(), !1));
  var l = om(), i = f(l);
  os(i, {
    get name() {
      return t();
    }
  }), L(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), Z("click", l, function(...c) {
    r()?.apply(this, c);
  }), w(n, l);
}, yc = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = cm();
  Et(o, 21, a, (l) => l.value, (l, i) => {
    var c = im();
    let u;
    var d = f(c);
    L(() => {
      u = Ke(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), C(d, e(i).label);
    }), Z("click", c, () => s()(e(i).value)), w(l, c);
  }), L(() => ve(o, "aria-label", t())), w(n, o);
};
var rm = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), sm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), om = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), lm = /* @__PURE__ */ M("<!> <!> <!>", 1), im = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), cm = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), um = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), dm = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), fm = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), hm = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), vm = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), gm = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), pm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), mm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), _m = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), bm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), wm = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), ym = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), xm = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), km = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), Sm = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Mm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Em = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Tm = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), Am = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Rm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Pm = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), zm = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), Om = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), Lm = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Cm(n, t) {
  Ft(t, !0);
  const a = (xe, Oe = $t, Ue = $t, Pe = $t, rt) => {
    let it = /* @__PURE__ */ bo(() => ci(rt?.(), 0));
    var et = sm();
    let bt;
    var Bt = f(et);
    os(Bt, {
      get name() {
        return Ue();
      }
    });
    var Dt = v(Bt, 2);
    {
      var xt = (zt) => {
        var Ht = rm(), qt = f(Ht);
        L(() => C(qt, e(it))), w(zt, Ht);
      };
      K(Dt, (zt) => {
        e(it) && zt(xt);
      });
    }
    L(() => {
      bt = Ke(et, 1, "tool svelte-cmxzsd", null, bt, { on: e(he) === Oe() }), ve(et, "aria-label", Pe()), ve(et, "aria-expanded", e(he) === Oe());
    }), Z("click", et, (zt) => wt(Oe(), zt)), w(xe, et);
  }, r = (xe) => {
    var Oe = lm(), Ue = Je(Oe);
    a(Ue, () => "stacks", () => "stacks", () => "Stacks");
    var Pe = v(Ue, 2);
    a(Pe, () => "zoom", () => "zoom", () => "Zoom");
    var rt = v(Pe, 2);
    ms(rt, () => e(_e) === "dark" ? "sun" : "moon", () => e(_e) === "dark" ? "White background" : "Black background", () => () => _(_e, Pi(e(_e) === "dark" ? "light" : "dark"), !0)), w(xe, Oe);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), c = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), d = se(t, "tiles", 3, null), m = se(t, "stacked", 3, null), h = se(t, "loading", 3, !1), p = se(t, "day", 3, null), x = se(t, "selecting", 3, !1), b = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = se(t, "onfilter", 3, () => {
  }), k = se(t, "onsort", 3, () => {
  }), S = se(t, "mixes", 3, null), A = se(t, "mix", 19, () => ({})), z = se(t, "onmix", 3, () => {
  }), I = se(t, "ondates", 3, () => {
  }), T = se(t, "onstack", 3, () => {
  }), P = se(t, "onzoom", 3, () => {
  }), j = se(t, "onclear", 3, () => {
  }), D = se(t, "onday", 3, () => {
  }), O = se(t, "onleaveday", 3, () => {
  }), N = se(t, "onselecting", 3, () => {
  }), B = se(t, "oncopy", 3, () => {
  }), U = se(t, "onstackthese", 3, null), q = se(t, "ontakeout", 3, null), ne = se(t, "seeingOut", 3, !1), le = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), X = se(t, "onnot", 3, () => {
  }), re = se(t, "fixing", 3, !1), ye = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), H = se(
    t,
    "onpeople",
    3,
    null
    // the same
  ), G = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), $ = se(t, "onkeep", 3, () => {
  }), J = se(t, "onlookkeep", 3, () => {
  }), he = /* @__PURE__ */ Q(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ke = /* @__PURE__ */ Q(0), de = null, ie = /* @__PURE__ */ Q(null), _e = /* @__PURE__ */ Q(Gt(Ri())), We = /* @__PURE__ */ Q(
    !1
    // the corner's icon has opened into its words
  );
  const ge = /* @__PURE__ */ W(() => d() ?? u()), Ae = /* @__PURE__ */ W(() => c().on ? m() ?? 0 : 0), ce = /* @__PURE__ */ W(() => xd(s(), o())), we = /* @__PURE__ */ W(() => kd(e(ce), o())), Ze = /* @__PURE__ */ W(() => x() && !p()), tt = (xe, Oe) => `${pt(xe)} ${xe === 1 ? Oe : Oe + "s"}`, Ge = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ne = /* @__PURE__ */ W(() => s()?.sorts ?? []), Qe = /* @__PURE__ */ W(() => e(Ne).flatMap((xe, Oe) => Oe % 2 ? [] : [
    {
      name: Ge[xe.value] ?? xe.label,
      ways: e(Ne).slice(Oe, Oe + 2)
    }
  ])), Me = /* @__PURE__ */ W(() => e(Qe).find(({ ways: xe }) => xe.some((Oe) => Oe.value === l()))), Xe = /* @__PURE__ */ W(() => e(Ne).find((xe) => xe.value === l())?.label ?? "");
  function ot(xe) {
    g()(xe.dimension, o()[xe.dimension].filter((Oe) => Oe !== xe.value));
  }
  function wt(xe, Oe) {
    de = Oe.currentTarget;
    const { left: Ue, width: Pe } = de.getBoundingClientRect();
    _(ke, Ue + Pe / 2), _(he, e(he) === xe ? "" : xe, !0);
  }
  Pt(() => e(he) ? po(() => _(he, "")) : void 0), Pt(() => e(Ze) && !e(he) ? po(() => N()(!1)) : void 0);
  function Ie(xe) {
    xe.key !== "Escape" || !e(he) || (_(he, ""), de?.focus({ preventScroll: !0 }));
  }
  function Ve() {
    e(We) && ye()(), _(We, !e(We));
  }
  Pt(() => {
    if (!e(We)) return;
    const xe = setTimeout(() => _(We, !1), 5e3);
    return () => clearTimeout(xe);
  });
  function fe(xe) {
    xe.target.closest(".out") || _(We, !1), !(!e(he) || xe.target.closest(".popover, .pill, .corner")) && (xe.preventDefault(), xe.stopPropagation(), _(he, ""));
  }
  Pt(() => {
    p()?.day, e(Ze), _(he, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(he) || e(We) ? "hidden" : "visible"));
  const me = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  wn(() => {
    const xe = document.documentElement.style, Oe = new ResizeObserver(() => xe.setProperty("--header-h", `calc(${e(ie).offsetHeight}px - var(--header-top))`));
    Oe.observe(e(ie));
    for (const [Ue, Pe] of Object.entries(me)) xe.setProperty(Ue, Pe);
    return () => {
      Oe.disconnect();
      for (const Ue in me) xe.removeProperty(Ue);
    };
  });
  var Ee = Lm();
  Ct("keydown", pn, Ie), Ct("click", pn, fe, !0);
  var Fe = Je(Ee);
  let at;
  var vt = f(Fe);
  let At;
  var oe = f(vt), ee = v(vt, 2), Te = f(ee), De = v(ee, 2);
  {
    var ct = (xe) => {
      var Oe = um();
      let Ue;
      var Pe = f(Oe);
      os(Pe, { name: "person" }), L(() => Ue = Ke(Oe, 1, "corner svelte-cmxzsd", null, Ue, { away: e(We), beside: G() })), Z("click", Oe, () => H()()), w(xe, Oe);
    };
    K(De, (xe) => {
      H() && !p() && xe(ct);
    });
  }
  var yt = v(De, 2);
  {
    var He = (xe) => {
      var Oe = dm();
      let Ue;
      var Pe = f(Oe);
      os(Pe, { name: "keep" }), L(() => {
        Ue = Ke(Oe, 1, "corner svelte-cmxzsd", null, Ue, { away: e(We) }), ve(Oe, "aria-expanded", e(he) === "keep");
      }), Z("click", Oe, (rt) => wt("keep", rt)), w(xe, Oe);
    };
    K(yt, (xe) => {
      G() && !p() && xe(He);
    });
  }
  var Le = v(yt, 2);
  {
    var ut = (xe) => {
      var Oe = fm();
      let Ue;
      var Pe = f(Oe);
      os(Pe, { name: "out" }), L(() => {
        Ue = Ke(Oe, 1, "out svelte-cmxzsd", null, Ue, { open: e(We) }), ve(Oe, "aria-expanded", e(We));
      }), Z("click", Oe, Ve), w(xe, Oe);
    };
    K(Le, (xe) => {
      ye() && !p() && xe(ut);
    });
  }
  var gt = v(Le, 2);
  {
    var St = (xe) => {
      var Oe = vm();
      Et(Oe, 21, () => e(we), (Ue) => Ue.dimension + " " + Ue.value, (Ue, Pe) => {
        var rt = hm(), it = f(rt), et = f(it);
        L(() => {
          ve(rt, "aria-label", `Remove ${e(Pe).title ?? ""}: ${e(Pe).label ?? ""}`), C(et, e(Pe).label);
        }), Z("click", rt, () => ot(e(Pe))), w(Ue, rt);
      }), w(xe, Oe);
    };
    K(gt, (xe) => {
      e(we).length && !p() && xe(St);
    });
  }
  Kn(Fe, (xe) => _(ie, xe), () => e(ie));
  var ft = v(Fe, 2);
  let V;
  var be = f(ft);
  {
    var Be = (xe) => {
      var Oe = ym(), Ue = Je(Oe);
      ms(Ue, () => "close", () => "Stop selecting", () => () => N()(!1));
      var Pe = v(Ue, 2), rt = f(Pe);
      {
        var it = (Dt) => {
          var xt = pm(), zt = Je(xt), Ht = f(zt), qt = v(zt, 2);
          {
            var xn = (kn) => {
              var Zn = gm(), Dn = f(Zn);
              L((Vt) => C(Dn, Vt), [() => tt(b().stacks, "stack")]), w(kn, Zn);
            };
            K(qt, (kn) => {
              b().stacks && kn(xn);
            });
          }
          L((kn) => C(Ht, kn), [() => tt(b().photos, "photo")]), w(Dt, xt);
        }, et = (Dt) => {
          var xt = mm();
          w(Dt, xt);
        };
        K(rt, (Dt) => {
          b().photos ? Dt(it) : Dt(et, -1);
        });
      }
      var bt = v(Pe, 2);
      {
        var Bt = (Dt) => {
          var xt = wm(), zt = Je(xt);
          {
            var Ht = (Vt) => {
              a(Vt, () => "who", () => "person", () => "Who is not in these photos");
            };
            K(zt, (Vt) => {
              le().all.length && Vt(Ht);
            });
          }
          var qt = v(zt, 2), xn = v(qt, 2);
          {
            var kn = (Vt) => {
              var Zt = _m();
              L(() => Zt.disabled = re()), Z("click", Zt, () => U()()), w(Vt, Zt);
            };
            K(xn, (Vt) => {
              U() && Vt(kn);
            });
          }
          var Zn = v(xn, 2);
          {
            var Dn = (Vt) => {
              var Zt = bm(), Sn = f(Zt);
              L(() => {
                Zt.disabled = re(), C(Sn, ne() ? "Put back" : "Take out");
              }), Z("click", Zt, () => q()()), w(Vt, Zt);
            };
            K(Zn, (Vt) => {
              q() && Vt(Dn);
            });
          }
          Z("click", qt, () => B()()), w(Dt, xt);
        };
        K(bt, (Dt) => {
          b().photos && Dt(Bt);
        });
      }
      w(xe, Oe);
    }, $e = (xe) => {
      var Oe = xm(), Ue = Je(Oe);
      ms(Ue, () => "close", () => "Back to all photos", () => () => O()());
      var Pe = v(Ue, 2);
      ms(Pe, () => "back", () => "Previous day", () => () => D()(p().previous), () => !p().previous);
      var rt = v(Pe, 2);
      ms(rt, () => "next", () => "Next day", () => () => D()(p().next), () => !p().next);
      var it = v(rt, 2);
      r(it), w(xe, Oe);
    }, mt = (xe) => {
      var Oe = km(), Ue = Je(Oe);
      a(Ue, () => "filters", () => "filter", () => "Filters", () => e(we).length);
      var Pe = v(Ue, 2);
      a(Pe, () => "sort", () => "sort", () => "Sort");
      var rt = v(Pe, 2);
      {
        var it = (Bt) => {
          a(Bt, () => "mix", () => "mix", () => "Style");
        };
        K(rt, (Bt) => {
          S() && Bt(it);
        });
      }
      var et = v(rt, 2);
      r(et);
      var bt = v(et, 2);
      ms(bt, () => "select", () => "Select", () => () => N()(!0)), w(xe, Oe);
    };
    K(be, (xe) => {
      e(Ze) ? xe(Be) : p() ? xe($e, 1) : xe(mt, -1);
    });
  }
  Rn(ft, (xe) => Pn?.(xe));
  var _t = v(ft, 2);
  {
    var lt = (xe) => {
      Vr(xe, {
        label: "Filters",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = Mm(), rt = Je(Pe), it = v(f(rt), 2);
          {
            var et = (Dt) => {
              var xt = Sm(), zt = Je(xt), Ht = f(zt), qt = v(zt, 2);
              L((xn) => C(Ht, xn), [
                () => e(ge) === null ? "" : tt(e(ge), "photo")
              ]), Z("click", qt, () => j()()), w(Dt, xt);
            };
            K(it, (Dt) => {
              e(we).length && Dt(et);
            });
          }
          var bt = v(rt, 2), Bt = f(bt);
          Sd(Bt, {
            get dimensions() {
              return e(ce);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (xe) => {
      Vr(xe, {
        label: "Sort",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = Rm(), rt = v(Je(Pe), 2), it = f(rt);
          Et(it, 21, () => e(Qe), (xt) => xt.name, (xt, zt) => {
            var Ht = Em();
            let qt;
            var xn = f(Ht), kn = f(xn);
            L(() => {
              qt = Ke(Ht, 1, "item svelte-cmxzsd", null, qt, { on: e(zt) === e(Me) }), ve(Ht, "aria-checked", e(zt) === e(Me)), C(kn, e(zt).name);
            }), Z("click", Ht, () => e(zt) !== e(Me) && k()(e(zt).ways[0].value)), w(xt, Ht);
          });
          var et = v(it, 2);
          {
            var bt = (xt) => {
              var zt = Tm(), Ht = f(zt);
              yc(Ht, () => "Order", () => e(Me).ways, l, k), w(xt, zt);
            };
            K(et, (xt) => {
              e(Me) && xt(bt);
            });
          }
          var Bt = v(et, 2);
          {
            var Dt = (xt) => {
              var zt = Am(), Ht = v(f(zt), 2);
              yc(Ht, () => "Dates", () => Si, i, I), xa(3, zt, () => G1, () => ({ duration: 200 })), w(xt, zt);
            };
            K(Bt, (xt) => {
              i() !== null && xt(Dt);
            });
          }
          w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Ce = (xe) => {
      Vr(xe, {
        label: "Style",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = Pm(), rt = f(Pe);
          Td(rt, {
            get groups() {
              return S();
            },
            get mix() {
              return A();
            },
            get onmix() {
              return z();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, ht = (xe) => {
      Vr(xe, {
        label: "Stacks",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = zm(), rt = f(Pe);
          {
            let it = /* @__PURE__ */ W(() => s()?.stacking), et = /* @__PURE__ */ W(() => !h() && u() !== null && u() === d());
            Ad(rt, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(it);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(et);
              },
              get onstack() {
                return T();
              }
            });
          }
          w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Nt = (xe) => {
      Vr(xe, {
        label: "Keep on this phone",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = Om(), rt = v(Je(Pe), 2);
          em(rt, {
            get keeping() {
              return G();
            },
            get onkeep() {
              return $();
            },
            get onlook() {
              return J();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (xe) => {
      Vr(xe, {
        label: "Who is not in these photos",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          Rd(Oe, {
            get people() {
              return le().all;
            },
            get disabled() {
              return re();
            },
            onnot: (Pe) => {
              _(he, ""), X()(Pe);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, kt = (xe) => {
      Vr(xe, {
        label: "Zoom",
        get from() {
          return e(ke);
        },
        slim: !0,
        children: (Oe, Ue) => {
          am(Oe, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    K(_t, (xe) => {
      e(he) === "filters" ? xe(lt) : e(he) === "sort" ? xe(Tt, 1) : e(he) === "mix" && S() ? xe(Ce, 2) : e(he) === "stacks" ? xe(ht, 3) : e(he) === "keep" && G() ? xe(Nt, 4) : e(he) === "who" && le().all.length ? xe(Rt, 5) : e(he) === "zoom" && xe(kt, 6);
    });
  }
  L(
    (xe, Oe) => {
      at = Ke(Fe, 1, "title svelte-cmxzsd", null, at, { three: H() && G() && !p() }), ve(vt, "aria-busy", h()), At = Ke(vt, 1, "svelte-cmxzsd", null, At, { loading: h() }), C(oe, xe), C(Te, Oe), V = Ke(ft, 1, "glass pill svelte-cmxzsd", null, V, { picking: e(Ze) });
    },
    [
      () => p() ? gr(p().day, "short") : e(ge) === null ? "Photos" : tt(e(ge), "photo"),
      () => [
        p() ? e(ge) !== null && tt(e(ge), "photo") : e(Xe),
        e(Ae) > 0 && tt(e(Ae), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), w(n, Ee), jt();
}
Wt(["click"]);
function Nm(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Di = "index.json", Im = /^pictures-(\d+|full)$/, Fi = () => navigator.storage.getDirectory();
async function xc() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Fi()).keys()
  ) {
    const a = Im.exec(t)?.[1];
    a && n.push(od(a));
  }
  return n;
}
async function Dm(n, { create: t = !1 } = {}) {
  const a = await (await Fi()).getDirectoryHandle(`pictures-${Ko(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Di)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const kc = async (n) => (await Fi()).removeEntry(`pictures-${Ko(n)}`, { recursive: !0 });
class Dd extends Error {
}
async function Fd(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Dd("could not be written", { cause: r });
  }
}
const Fm = Fd, Sc = (n, t) => Fd(n, Di, JSON.stringify(t));
async function jm(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Di && t.add(a);
  return t;
}
async function Bm(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const jd = "photos.keep", Tl = "photos.keep.views", Hm = 4, Mc = 3e4, qm = 5 * 6e4, Wm = 3e3, Ym = 3e7, _s = () => zn ? od(zn.level()) : Math.max(0, Number(localStorage.getItem(jd)) || 0), Um = () => "serviceWorker" in navigator && "caches" in window && (zn !== null || "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}));
class bs extends Error {
}
function Km({ onState: n, onSaid: t, views: a }) {
  const r = { level: _s(), offers: null, state: "", done: 0, total: 0, closed: zn !== null };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (N) => {
    Object.assign(r, N), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), m = () => navigator.serviceWorker.controller, h = () => m()?.postMessage({ kept: !0 });
  function p() {
    return new Promise((N) => {
      const { port1: B, port2: U } = new MessageChannel();
      B.onmessage = ({ data: q }) => N(q), m().postMessage({ ask: "check" }, [U]);
    });
  }
  async function x() {
    if (!m()) return;
    l = Date.now();
    const N = await p();
    if (t(N), !N.signedOut) {
      if (!N.offline) return g(N.mark);
      l = 0, !zn && _s() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function b(N) {
    const B = await fetch("/api/pictures", { signal: N });
    if (!B.ok) throw new Error(`/api/pictures ${B.status}`);
    const U = Xh(await B.json());
    return u({ offers: Vh(U) }), U;
  }
  function g(N = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: B } = s;
    c = !1;
    const U = () => navigator.locks.request("keep", { signal: B }, () => (zn ? k : S)(B, N));
    return o = o.then(U).catch((q) => {
      if (B.aborted) return;
      if (zn) return void (q instanceof bs ? c = !0 : i = setTimeout(() => g(N), Mc));
      const ne = q instanceof Dd;
      u({ state: ne ? "full" : q instanceof bs ? "wifi" : "offline" }), !ne && !(q instanceof bs) && (i = setTimeout(() => g(N), Mc));
    }), o;
  }
  async function k(N, B) {
    if (!N.aborted) {
      zn.sync();
      for (const U of await xc()) await kc(U);
      _s() && await j(N, B);
    }
  }
  async function S(N, B) {
    if (N.aborted) return;
    const U = _s();
    u({ level: U });
    for (const $ of await xc()) $ > U && await kc($);
    if (h(), !U) return u({ state: "", done: 0, total: 0 });
    const q = await b(N), ne = [];
    let le = 0, X = 0;
    for (const { edge: $, bytes: J, photos: he } of q) {
      if ($ > U || !he.length) continue;
      const { folder: ke, packs: de } = await Dm($, { create: !0 }), ie = await jm(ke), { good: _e, missing: We } = Gh(he, de.filter(({ name: ce }) => ie.has(ce)));
      for (const { name: ce } of _e) ie.delete(ce);
      await Bm(ke, ie), _e.length < de.length && await Sc(ke, _e);
      const ge = { folder: ke, packs: _e }, Ae = J / he.length;
      X += J, le += Ae * (he.length - We.length);
      for (const ce of Kh(We, Uh($))) ne.push({ size: ge, edge: $, list: ce, each: Ae });
    }
    if (h(), N.aborted) return;
    const re = X - le, ye = new Set(ne.map(({ size: $ }) => $));
    let H = performance.now();
    if (u({ done: le, total: X, state: ne.length ? "working" : "kept" }), d()) {
      if (ne.length) throw new bs();
      c = P(B);
      return;
    }
    const G = re > Ym ? await D() : null;
    try {
      await j(N, B);
      const $ = new AbortController(), J = AbortSignal.any([N, $.signal]), he = async () => {
        for (let ie; !J.aborted && (ie = ne.shift()); ) {
          if (d()) throw new bs();
          if (_s() !== U) return void g();
          await I(ie, J), le += ie.each * ie.list.length, J.aborted || u({ done: le }), !(performance.now() - H < Wm) && (H = performance.now(), await A(ie.size));
        }
      };
      let ke = null;
      const de = (ie) => {
        ke ??= ie, $.abort();
      };
      await Promise.all(Array.from({ length: Hm }, () => he().catch(de)));
      for (const ie of ye) await A(ie).catch(() => {
      });
      if (ke) throw ke;
    } finally {
      G?.release().catch(() => {
      });
    }
    N.aborted || u({ state: "kept", done: X });
  }
  async function A({ folder: N, packs: B }) {
    await Sc(N, B), h();
  }
  let z = 0;
  async function I({ edge: N, size: B, list: U }, q) {
    const ne = await fetch(`/many/${Ko(N)}/${U.join(",")}`, { signal: q });
    if (!ne.ok) throw new Error(`/many ${ne.status}`);
    const le = new Uint8Array(await ne.arrayBuffer()), X = Nm(le);
    if (X.length !== U.length) throw new Error("/many was cut short");
    const re = X.flatMap((H, G) => H ? [{ s: U[G], bytes: le.subarray(...H) }] : []);
    if (!re.length || q.aborted) return;
    const ye = `${Date.now().toString(36)}-${z++}`;
    await Fm(B.folder, ye, new Blob(re.map(({ bytes: H }) => H))), B.packs.push({ name: ye, ids: re.map(({ s: H }) => H), sizes: re.map(({ bytes: H }) => H.length) });
  }
  const T = (N) => `${N} ${JSON.stringify(a().map((B) => B(null)))}`, P = (N) => !!N && localStorage.getItem(Tl) !== T(N);
  async function j(N, B) {
    if (!P(B)) return;
    const U = T(B);
    for (const q of a())
      for (let ne = null; ; ) {
        if (d()) throw new bs();
        const le = await fetch(q(ne), { signal: N, priority: "low", headers: { [Wh]: "1" } });
        if (!le.ok) throw new Error(`the lists ${le.status}`);
        if (ne = (await le.json()).next, !ne) break;
      }
    localStorage.setItem(Tl, U);
  }
  async function D() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const O = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > qm) && x();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(N) {
      zn && window.addEventListener("photosapp", (B) => u(
        /** @type {CustomEvent} */
        B.detail
      )), u(zn ? JSON.parse(zn.told()) : {}), navigator.serviceWorker.addEventListener("message", ({ data: B }) => B.news ? x() : t(B)), document.addEventListener("visibilitychange", O), window.addEventListener("online", O), navigator.connection?.addEventListener?.("change", O), N && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, m() || await new Promise((B) => navigator.serviceWorker.addEventListener("controllerchange", B, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : b().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(N) {
      return zn ? zn.keep(Ko(N)) : localStorage.setItem(jd, String(N)), localStorage.removeItem(Tl), N && !zn && navigator.storage?.persist?.(), u({ level: N, ...!zn && { state: N ? "working" : "" } }), m() && N ? x() : g();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), navigator.onLine && zn?.lock(), _s() > 0 && !!m();
    }
  };
}
const Gm = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/api/people", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Ec = "That photo is no longer in the library.", Tc = "The file for that photo is not where it should be.", Xm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ec,
  "/api/reveal 404": Ec,
  "/api/reveal 403": Tc,
  "/api/reveal 409": Tc
};
function Vm(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Gm.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Xm[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Jm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Zm(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = Jm } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var m = Qm(n), h = n.clientWidth / a.width / m, p = n.clientHeight / a.height / m, x = t.left + t.width * u, b = t.top + t.height * d, g = a.left + a.width * u, k = a.top + a.height * d, S = (x - g) * h, A = (b - k) * p, z = t.width / a.width, I = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + A * A)) : o,
    easing: l,
    css: (T, P) => {
      var j = P * S, D = P * A, O = T + P * z, N = T + P * I;
      return `transform: ${c} translate(${j}px, ${D}px) scale(${O}, ${N});`;
    }
  };
}
function Qm(n) {
  if ("currentCSSZoom" in n)
    return (
      /** @type {number} */
      n.currentCSSZoom
    );
  for (var t = n, a = 1; t !== null; )
    a *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return a;
}
const $m = 0.92;
async function e0(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * $m : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const t0 = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, n0 = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, a0 = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var r0 = /* @__PURE__ */ Jn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), s0 = /* @__PURE__ */ Jn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), o0 = /* @__PURE__ */ Jn('<path d="M9 5.6v4M9 12.1v.1"></path>'), l0 = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), i0 = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), c0 = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function u0(n, t) {
  Ft(t, !0);
  let a = se(t, "state", 3, null), r = se(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = se(t, "pixels", 3, 0), o = se(t, "shown", 3, !1), l = se(t, "corner", 19, () => ({ x: 0, y: 0 })), i = se(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ W(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ W(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var m = c0();
  let h;
  var p = f(m);
  let x;
  var b = f(p);
  {
    var g = (k) => {
      var S = i0(), A = Je(S);
      let z;
      var I = v(f(A));
      {
        var T = (ne) => {
          var le = r0();
          ve(le, "stroke-dasharray", c);
          let X;
          L(() => X = Xt(le, "", X, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), w(ne, le);
        };
        K(I, (ne) => {
          a() !== "failed" && ne(T);
        });
      }
      var P = v(I);
      {
        var j = (ne) => {
          var le = s0();
          w(ne, le);
        };
        K(P, (ne) => {
          e(u) && ne(j);
        });
      }
      var D = v(P);
      {
        var O = (ne) => {
          var le = o0();
          w(ne, le);
        };
        K(D, (ne) => {
          a() === "failed" && ne(O);
        });
      }
      var N = v(A, 2), B = f(N), U = v(N, 2);
      {
        var q = (ne) => {
          var le = l0(), X = f(le);
          L((re) => C(X, re), [() => n0(s())]), w(ne, le);
        };
        K(U, (ne) => {
          a() === "full" && ne(q);
        });
      }
      L(() => {
        z = Ke(A, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), C(B, e(d));
      }), w(k, S);
    };
    K(b, (k) => {
      o() && k(g);
    });
  }
  Rn(p, (k) => Pn?.(k)), L(() => {
    h = Xt(m, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ke(p, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), w(n, m), jt();
}
function d0(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function f0(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function h0(n) {
  return { action: "remove", photos: [n.s] };
}
function v0(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function g0(n) {
  return n?.endsWith("-alone") ?? !1;
}
const p0 = 25;
function Ac(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = hl(o) * a;
    s + Ln + l > t && (r.push([]), s = -Ln), r.at(-1).push(l), s += Ln + l;
  }
  return r;
}
function Rc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(hl)));
  const o = (d) => {
    const m = Ac(n, t, d).length;
    return m * d + Ln * (m - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < p0 && r < s; d++) {
    const m = (r + s) / 2;
    o(m) ? r = m : s = m;
  }
  const l = Ac(n, t, r), i = (d) => d.reduce((m, h) => m + h, 0) + Ln * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - Ln * (l.length - 1)) / 2;
  return l.flatMap((d, m) => {
    let h = c;
    return d.map((p) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + m * (r + Ln)),
        w: Math.round(p),
        h: Math.round(r)
      };
      return h += p + Ln, x;
    });
  });
}
function Pc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function m0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Qr = { scale: 1, x: 0, y: 0 }, _0 = 8, b0 = 2, w0 = 2e-3, y0 = 0.01, x0 = 33, k0 = (n, t, a) => Math.max(_0, b0 * t / (Math.max(n.w, n.h, 1) * a)), S0 = 2.5, M0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? x0 : 1) * (a && Math.abs(n) < 50 ? y0 : w0));
function zc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function lo(n, t, a, r, s) {
  return n.scale <= 1 ? Qr : {
    scale: n.scale,
    x: zc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: zc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function E0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return lo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const T0 = 8, A0 = 300, R0 = 40, P0 = 60;
function z0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, g] = [...s.values()];
    return g ? { x: (b.x + g.x) / 2, y: (b.y + g.y) / 2, gap: Math.max(1, Math.hypot(b.x - g.x, b.y - g.y)) } : b && { ...b, gap: 0 };
  }
  function m({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    s.set(b, { x: g, y: k }), i = s.size > 1, l = { x: g, y: k }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: g, y: k }), !i) {
      if (Math.hypot(g - l.x, k - l.y) < T0) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const A = d(), [z, I] = [A.x - o.x, A.y - o.y];
    if (s.size > 1) n(A.gap / o.gap, o, z, I);
    else {
      const T = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + z / T * 0.7, y: c.y * 0.3 + I / T * 0.7, at: S }, t(z, I);
    }
    o = A;
  }
  function p({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < P0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const A = u !== null && S - u.at < A0 && Math.hypot(g - u.x, k - u.y) < R0;
    u = A ? null : { x: g, y: k, at: S }, r({ x: g, y: k }, A);
  }
  function x({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: m, move: h, up: p, cancel: x, moved: () => i };
}
const Al = (n) => {
  var t = O0();
  w(n, t);
};
var O0 = /* @__PURE__ */ Jn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), L0 = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), C0 = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), N0 = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), I0 = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), D0 = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), F0 = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), j0 = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), B0 = /* @__PURE__ */ M("<div><!> <!></div>"), H0 = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), q0 = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), W0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Y0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), U0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), K0 = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), G0 = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function X0(n, t) {
  Ft(t, !0);
  const a = (te, ze = $t, qe = $t, Mt = $t) => {
    var It = C0(), Kt = Je(It), dn = v(Kt, 2);
    let Fn;
    var rr = v(dn, 2);
    {
      var Gr = (ua) => {
        var hn = L0();
        L(() => ve(hn, "src", e(Ze))), Ct("load", hn, (yn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            yn.currentTarget
          );
          jn.classList.add("loaded"), _(ge, Math.max(jn.naturalWidth, jn.naturalHeight), !0), _(we, t0(jn.naturalWidth, jn.naturalHeight, id));
        }), Ct("error", hn, Be), w(ua, hn);
      };
      K(rr, (ua) => {
        ze().id === e(ce) && e(Ze) && e(tt) === e(ce) && ua(Gr);
      });
    }
    L(
      (ua, hn, yn) => {
        ve(Kt, "src", ua), ve(Kt, "decoding", gn && !Mt() ? "async" : "sync"), ve(dn, "src", hn), ve(dn, "decoding", e(H) >= 0 ? "sync" : "async"), Fn = Ke(dn, 1, "svelte-5g1i2z", null, Fn, yn);
      },
      [
        () => Ms(ze().s),
        () => Go(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(ne).has(ze().id) })
      ]
    ), Ct("load", dn, () => _(ne, new Set(e(ne)).add(ze().id), !0)), w(te, It);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), u = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), m = se(t, "fixing", 3, !1), h = se(t, "still", 3, !1), p = se(t, "back", 3, !1), x = se(t, "forward", 3, !1), b = se(t, "onstep", 3, () => {
  }), g = se(t, "onreveal", 3, null), k = se(t, "ontakeout", 3, null), S = se(t, "seeingOut", 3, !1), A = se(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ Q(Gt(document.documentElement.clientWidth)), I = /* @__PURE__ */ Q(Gt(document.documentElement.clientHeight));
  const T = 84, P = 44, j = /* @__PURE__ */ W(() => e(z) < 640), D = /* @__PURE__ */ W(() => e(j) ? 64 : 28), O = /* @__PURE__ */ W(() => e(j) ? 12 : 72), N = /* @__PURE__ */ W(() => r().length > 1), B = /* @__PURE__ */ W(() => e(N) ? `${r().length} photos in this stack` : "One photo"), U = /* @__PURE__ */ W(() => r().findIndex((te) => te.id === s()));
  let q = /* @__PURE__ */ Q(null), ne = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set()));
  const le = /* @__PURE__ */ W(() => Math.max(0, e(z) - e(O) * 2)), X = /* @__PURE__ */ W(() => Math.max(0, e(I) - e(D) - T)), re = /* @__PURE__ */ W(() => Rc(r(), e(le), e(X)));
  let ye = /* @__PURE__ */ Q(null);
  const H = /* @__PURE__ */ W(() => m0(r(), e(ye))), G = /* @__PURE__ */ W(() => e(re).map((te, ze) => ze === e(H) ? Rc([r()[ze]], e(le), e(X))[0] : te)), $ = /* @__PURE__ */ W(() => e(H) >= 0 ? `${e(H) + 1} of ${r().length}` : `${r().length} photos`), J = /* @__PURE__ */ W(() => r()[e(H) >= 0 ? e(H) : Math.max(0, e(U))]), he = 200, ke = 500, de = /* @__PURE__ */ W(() => e(N) ? e(H) : 0);
  let ie = /* @__PURE__ */ Q(Qr), _e = /* @__PURE__ */ Q(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), We = /* @__PURE__ */ Q(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), ge = /* @__PURE__ */ Q(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Ae = /* @__PURE__ */ Q(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ce = /* @__PURE__ */ Q(null), we = /* @__PURE__ */ Q(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ze = /* @__PURE__ */ Q(null), tt = /* @__PURE__ */ Q(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ge = /* @__PURE__ */ W(() => ({ w: e(z), h: e(I) })), Ne = (te) => ({
    ...e(G)[te],
    x: e(G)[te].x + e(O),
    y: e(G)[te].y + e(D)
  });
  function Qe(te) {
    e(de) < 0 || e(qt) || (te.preventDefault(), !e(Ae) && (Ue(), zt(), Me(M0(te), { x: te.clientX, y: te.clientY })));
  }
  function Me(te, ze) {
    const qe = Ne(e(de)), Mt = k0(qe, e(Le) === e(ce) ? e(ge) : 0, devicePixelRatio);
    _(ie, E0(e(ie), te, ze, qe, e(Ge), Mt)), e(Le) === e(ce) && e(we).state === "failed" && performance.now() - be > ft && gi(V);
  }
  const Xe = 300, ot = 300;
  let wt = 1, Ie = null, Ve = !1, fe = 0, me = 0, Ee = 0, Fe = !1, at = !1, vt = /* @__PURE__ */ Q(
    !1
    // a double tap's change of size is seen to happen
  );
  const At = z0({
    onpinch(te, ze, qe, Mt) {
      if (e(qt) || e(_e) > 1.01) return;
      if (e(de) >= 0) {
        const dn = Ne(e(de)), Fn = Ie && {
          x: dn.x + dn.w / 2 + e(ie).x + Ie.x * dn.w * e(ie).scale,
          y: dn.y + dn.h / 2 + e(ie).y + Ie.y * dn.h * e(ie).scale
        };
        Me(te, Fn ?? ze), _(ie, lo(e(ie), qe, Mt, dn, e(Ge)));
        return;
      }
      if (wt *= te, wt < 1.06) return;
      const It = ut(ze), Kt = Ne(It);
      Ie = {
        x: (ze.x - Kt.x) / Kt.w - 0.5,
        y: (ze.y - Kt.y) / Kt.h - 0.5
      }, it(It, !1);
    },
    onpan(te, ze) {
      e(de) >= 0 && e(_e) <= 1.01 && _(ie, lo(e(ie), te, ze, Ne(e(de)), e(Ge)));
    },
    onthrow(te, ze) {
      if (e(de) < 0 || e(ie).scale <= 1 || Nt()) return;
      let qe = performance.now();
      const Mt = (It) => {
        const Kt = Math.min(Math.max(It - qe, 0), 32);
        if (qe = It, Ee = 0, e(de) < 0 || e(qt)) return;
        const dn = e(ie);
        if (_(ie, lo(e(ie), te * Kt, ze * Kt, Ne(e(de)), e(Ge))), Kt && e(
          ie
          // at its edge
        ).x === dn.x && e(ie).y === dn.y) return;
        const Fn = Math.exp(-Kt / ot);
        [te, ze] = [te * Fn, ze * Fn], Math.hypot(te, ze) > 0.03 && (Ee = requestAnimationFrame(Mt));
      };
      Ee = requestAnimationFrame(Mt);
    },
    ontap(te, ze) {
      if (Ve) return Zt();
      !ze || e(de) < 0 || e(qt) || e(_e) > 1.01 || (fe = performance.now() + Xe, Ue(), _(vt, !Nt()), e(ie).scale > 1 ? _(ie, Qr) : Me(S0, te));
    }
  });
  function oe() {
    cancelAnimationFrame(Ee), Ee = 0, clearTimeout(me);
  }
  function ee(te) {
    te.target.closest(".lane, .actions, .tools") || (Fe = Ee !== 0, oe(), _(vt, !1), wt = 1, Ie = null, Ve = !te.target.closest(".frame"), At.down(te));
  }
  function Te(te) {
    if (te.pointerType !== "touch") return He();
    At.up(te), (At.moved() || Fe) && (fe = performance.now() + Xe);
  }
  function De(te, ze) {
    performance.now() < fe || (te !== e(H) ? it(te, ze.detail === 0) : at && ze.detail !== 0 ? (clearTimeout(me), me = setTimeout(() => e(H) >= 0 && !e(qt) && et(), Xe)) : et());
  }
  function ct(te) {
    e(ie).scale <= 1 || _(Ae, { x: te.clientX, y: te.clientY, gone: !1 }, !0);
  }
  function yt(te) {
    if (!e(Ae)) return;
    const [ze, qe] = [te.clientX - e(Ae).x, te.clientY - e(Ae).y];
    !e(Ae).gone && Math.hypot(ze, qe) < 4 || (_(ie, lo(e(ie), ze, qe, Ne(e(de)), e(Ge))), _(Ae, { x: te.clientX, y: te.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(Ae)?.gone) {
      const te = (ze) => ze.stopPropagation();
      window.addEventListener("click", te, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", te, { capture: !0 }));
    }
    _(Ae, null);
  }
  const Le = /* @__PURE__ */ W(() => r()[e(de)]?.id);
  Pt(() => {
    e(Le), _(ie, Qr), _(Ae, null), _(vt, !1), oe(), bn(() => e(we).state) === "loading" && _(ce, null);
  });
  function ut({ x: te, y: ze }) {
    const qe = (Mt) => {
      const It = Ne(Mt);
      return Math.hypot(It.x + It.w / 2 - te, It.y + It.h / 2 - ze);
    };
    return r().reduce((Mt, It, Kt) => qe(Kt) < qe(Mt) ? Kt : Mt, 0);
  }
  const gt = () => !gn || a0(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), St = /* @__PURE__ */ W(() => {
    const te = e(ie).scale * e(_e);
    if (e(qt) || te <= 1.01 && (e(de) < 0 || !gt())) return null;
    const { x: ze, y: qe } = e(We), Mt = window.visualViewport, It = e(de) < 0 ? ut({ x: ze + Mt.width / 2, y: qe + Mt.height / 2 }) : e(de);
    return e(G)[It] && Zh(Math.max(e(G)[It].w, e(G)[It].h) * devicePixelRatio * te) ? r()[It].id : null;
  });
  Pt(() => {
    const te = e(St) ?? (e(de) >= 0 && !e(qt) && gt() ? e(Le) : null);
    if (!te) return;
    const ze = setTimeout(() => _(ce, te, !0), e(St) ? he : ke);
    return () => clearTimeout(ze);
  }), Pt(() => {
    e(St) && _(tt, e(St), !0);
  });
  const ft = 1e3;
  let V = /* @__PURE__ */ Q(0), be = 0;
  function Be() {
    be = performance.now(), _(we, { state: "failed" });
  }
  Pt(() => {
    e(V);
    const te = e(ce), ze = bn(() => r().find((It) => It.id === te)?.s);
    if (_(ge, 0), _(we, { state: null }), !ze) return;
    const qe = new AbortController();
    let Mt = null;
    return _(we, { state: "loading", share: null }), e0(Qh(ze), (It) => !qe.signal.aborted && _(we, { state: "loading", share: It }), qe.signal).then((It) => {
      qe.signal.aborted || (It ? _(Ze, Mt = URL.createObjectURL(It), !0) : _(we, { state: "most" }));
    }).catch(() => qe.signal.aborted || Be()), () => {
      qe.abort(), _(Ze, null), Mt && URL.revokeObjectURL(Mt);
    };
  }), wn(() => {
    const te = window.visualViewport, ze = () => {
      e(_e) !== te.scale && zt(), _(_e, te.scale, !0), _(We, { x: te.offsetLeft, y: te.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) te.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) te.removeEventListener(qe, ze);
    };
  });
  function $e(te, ze, qe) {
    const Mt = te.id === s() || qe === e(H) ? o() : l().get(te.id);
    return Mt ? Pc(
      {
        x: Mt.left - e(O),
        y: Mt.top - e(_t) - e(D),
        w: Mt.width,
        h: Mt.height
      },
      ze
    ) : null;
  }
  let mt = window.scrollY, _t = /* @__PURE__ */ Q(0);
  Pt(() => {
    o(), mt = window.scrollY;
  });
  let lt = /* @__PURE__ */ Q(null);
  const Tt = /* @__PURE__ */ W(() => e(J)?.id);
  Pt(() => {
    const te = e(Tt);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Mt = await i()(te);
        ze && _(lt, Mt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Ce = 220, ht = 110, Nt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Rt = /* @__PURE__ */ Q(null), kt = null, xe = 0;
  const Oe = (te) => e(q)?.querySelectorAll(".frame")[te];
  function Ue() {
    kt?.cancel(), kt = null, _(Rt, null);
  }
  async function Pe(te, ze) {
    const qe = e(q).querySelector(".frames").getBoundingClientRect(), Mt = Oe(te).getBoundingClientRect();
    if (Ue(), _(ye, ze, !0), Nt() || (_(Rt, r()[te].id, !0), await Cr(), !e(
      q
      // closed meanwhile
    ))) return;
    const It = {
      x: Mt.left - qe.left,
      y: Mt.top - qe.top,
      w: Mt.width,
      h: Mt.height
    }, Kt = Oe(te)?.animate({ transform: [Pc(It, e(G)[te]) ?? "none", "none"] }, {
      duration: Ce,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return Ue();
    kt = Kt, Kt.onfinish = () => kt === Kt && Ue();
  }
  let rt = !1;
  function it(te, ze) {
    e(qt) || (rt = ze, Pe(te, { id: r()[te].id, at: te }), e(q).focus({ preventScroll: !0 }));
  }
  async function et() {
    const te = e(H);
    _(ie, Qr), await Pe(te, null), rt && e(q) && Oe(te)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function bt(te) {
    const ze = e(H) + te;
    ze < 0 || ze >= r().length || (Ue(), _(ye, { id: r()[ze].id, at: ze }, !0));
  }
  Pt(() => {
    e(H), r().length < 2 && _(ye, null), Cr().then(() => {
      document.activeElement === document.body && e(q)?.focus({ preventScroll: !0 });
    });
  });
  const Bt = 1600;
  let Dt = /* @__PURE__ */ Q(!1), xt = 0;
  function zt() {
    _(Dt, !1), clearTimeout(xt), xt = setTimeout(() => _(Dt, !0), Bt);
  }
  const Ht = 220;
  let qt = /* @__PURE__ */ Q(!1), xn = 0;
  const kn = 2400, Zn = /* @__PURE__ */ W(() => e(we).state !== null && e(we).state !== "loading");
  let Dn = /* @__PURE__ */ Q(!1);
  Pt(() => {
    if (!e(Zn)) return;
    _(Dn, !0);
    const te = setTimeout(() => _(Dn, !1), kn);
    return () => {
      clearTimeout(te), _(Dn, !1);
    };
  });
  const Vt = /* @__PURE__ */ W(() => e(we).state !== null && e(ie).scale * e(_e) > 1.01 && !e(qt) && (e(de) < 0 || e(Le) === e(ce)) && (!e(Zn) || e(Dn) || !e(Dt)));
  function Zt() {
    e(qt) || (Ue(), _(ie, Qr), _(_t, window.scrollY - mt), _(qt, !0), xn = setTimeout(A(), Ht));
  }
  function Sn(te, ze = !1) {
    if (e(qt)) return;
    if (e(H) < 0) {
      b()(te, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - xe < ht || (xe = qe, bt(te));
  }
  function qa(te) {
    const ze = [...e(q).querySelectorAll("button:not(:disabled)")].filter((It) => It.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Mt = qe >= 0 || document.activeElement === e(q);
    (te.shiftKey ? qe > 0 : Mt && qe < ze.length - 1) || (te.preventDefault(), ze.at(te.shiftKey ? -1 : 0)?.focus());
  }
  function un(te) {
    if (!(te.altKey || te.ctrlKey || te.metaKey)) {
      if (te.key === "Tab") {
        qa(te);
        return;
      }
      if (te.key === "Escape") {
        e(ie).scale > 1 ? _(ie, Qr) : e(H) >= 0 && !e(qt) ? et() : Zt();
        return;
      }
      if ((te.key === "Enter" || te.key === " ") && te.target === e(q)) {
        if (te.preventDefault(), te.repeat || !e(N)) return;
        e(H) >= 0 ? et() : it(Math.max(0, e(U)), !1);
        return;
      }
      te.key !== "ArrowLeft" && te.key !== "ArrowRight" || (te.preventDefault(), Sn(te.key === "ArrowLeft" ? -1 : 1, te.repeat));
    }
  }
  function en(te) {
    if (!(te.button !== 0 || !e(q).contains(te.target))) {
      if (at = te.pointerType === "touch", at) return ee(te);
      te.target.closest(".frame.near") && ct(te), te.target.closest(".frame, .lane, .actions") || Zt();
    }
  }
  wn(() => po(Zt)), Pt(() => e(H) >= 0 ? po(() => !e(qt) && et()) : void 0), wn(() => (e(q)?.focus(), zt(), () => {
    kt?.cancel(), oe(), clearTimeout(xt), clearTimeout(xn);
  }));
  var tn = G0();
  Ct("keydown", pn, un), Ct("pointerdown", pn, en), Ct("pointermove", pn, (te) => (zt(), te.pointerType === "touch" ? At.move(te) : yt(te))), Ct("pointerup", pn, Te), Ct("pointercancel", pn, (te) => (At.cancel(te), He()));
  let ta, na;
  var mn = f(tn);
  let la, tr;
  Et(mn, 31, r, (te) => te.id, (te, ze, qe) => {
    var Mt = B0();
    let It, Kt;
    var dn = f(Mt);
    {
      var Fn = (hn) => {
        var yn = N0(), jn = f(yn);
        a(jn, () => e(ze), () => e(G)[e(qe)], () => e(qe) === e(U)), L(() => ve(yn, "aria-label", e(qe) === e(H) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(U) ? ", the cover" : ""}`)), Z("click", yn, (sr) => De(e(qe), sr)), w(hn, yn);
      }, rr = (hn) => {
        var yn = I0(), jn = f(yn);
        a(jn, () => e(ze), () => e(G)[e(qe)], () => !0), w(hn, yn);
      };
      K(dn, (hn) => {
        e(N) ? hn(Fn) : hn(rr, -1);
      });
    }
    var Gr = v(dn, 2);
    {
      var ua = (hn) => {
        var yn = j0();
        let jn;
        var sr = f(yn);
        {
          var Xr = (Sa) => {
            var y = D0(), E = f(y);
            Al(E), w(Sa, y);
          }, Us = (Sa) => {
            var y = F0(), E = f(y);
            Al(E), Z("click", y, () => d()("cover", e(ze))), w(Sa, y);
          };
          K(sr, (Sa) => {
            e(qe) === e(U) ? Sa(Xr) : Sa(Us, -1);
          });
        }
        var Sr = v(sr, 2);
        L(() => jn = Ke(yn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(G)[e(qe)].w < 264,
          tiny: e(G)[e(qe)].w < 130
        })), Z("click", Sr, () => d()("remove", e(ze))), w(hn, yn);
      };
      K(Gr, (hn) => {
        e(N) && u() && hn(ua);
      });
    }
    L(
      (hn, yn) => {
        It = Ke(Mt, 1, "frame svelte-5g1i2z", null, It, hn), Kt = Xt(Mt, "", Kt, yn);
      },
      [
        () => ({
          cover: e(qe) === e(U),
          large: e(qe) === e(H),
          top: e(ze).id === e(Rt),
          near: e(qe) === e(de) && e(ie).scale > 1,
          eased: e(qe) === e(de) && e(vt),
          held: e(qe) === e(de) && e(Ae) !== null,
          flies: e(qe) === e(U) || l().has(e(ze).id) || e(qt) && e(qe) === e(H)
        }),
        () => ({
          left: `${e(G)[e(qe)].x ?? ""}px`,
          top: `${e(G)[e(qe)].y ?? ""}px`,
          width: `${e(G)[e(qe)].w ?? ""}px`,
          height: `${e(G)[e(qe)].h ?? ""}px`,
          "--flight": $e(e(ze), e(G)[e(qe)], e(qe)),
          scale: e(qe) === e(de) && e(ie).scale > 1 ? e(ie).scale : null,
          translate: e(qe) === e(de) && e(ie).scale > 1 ? `${e(ie).x}px ${e(ie).y}px` : null
        })
      ]
    ), Ah(Mt, () => Zm, () => ({ duration: e(H) >= 0 || Nt() ? 0 : 220 })), w(te, Mt);
  });
  var Gn = v(mn, 2);
  let je;
  var ga = f(Gn);
  {
    var Dr = (te) => {
      var ze = H0(), qe = f(ze);
      L(() => C(qe, e($))), w(te, ze);
    };
    K(ga, (te) => {
      e(N) && te(Dr);
    });
  }
  var Fr = v(ga, 2), yr = f(Fr), ia = v(Fr, 2);
  {
    var jr = (te) => {
      var ze = q0(), qe = Je(ze);
      let Mt;
      var It = f(qe);
      Al(It);
      var Kt = v(It, 1, !0), dn = v(qe, 2), Fn = f(dn);
      L(() => {
        Mt = Ke(qe, 1, "crown svelte-5g1i2z", null, Mt, { on: e(H) === e(U) }), ve(qe, "aria-disabled", e(H) === e(U)), C(Kt, e(H) === e(U) ? "Cover" : "Make cover"), C(Fn, e(j) ? "Take out" : "Take out of stack");
      }), Z("click", qe, () => e(H) !== e(U) && d()("cover", e(J))), Z("click", dn, () => d()("remove", e(J))), w(te, ze);
    }, xr = (te) => {
      var ze = W0(), qe = v(f(ze)), Mt = f(qe);
      L(
        (It) => {
          ze.disabled = !e(lt)?.day, C(Mt, It);
        },
        [() => e(lt)?.day ? pt(e(lt).count) : ""]
      ), Z("click", ze, () => c()(s())), w(te, ze);
    };
    K(ia, (te) => {
      e(H) >= 0 && u() ? te(jr) : c() && te(xr, 1);
    });
  }
  var nr = v(ia, 2);
  {
    var vs = (te) => {
      var ze = Y0();
      L(() => ve(ze, "title", e(N) && e(H) < 0 ? "Show the cover in its folder" : null)), Z("click", ze, () => g()(e(J))), w(te, ze);
    };
    K(nr, (te) => {
      g() && !(e(j) && e(H) >= 0) && te(vs);
    });
  }
  var Br = v(nr, 2);
  {
    var Hr = (te) => {
      var ze = U0(), qe = f(ze);
      L(() => C(qe, S() ? "Put back" : "Take out")), Z("click", ze, () => k()(e(J))), w(te, ze);
    };
    K(Br, (te) => {
      k() && (!e(N) || e(H) >= 0) && te(Hr);
    });
  }
  var ar = v(Br, 2);
  {
    var qr = (te) => {
      var ze = K0(), qe = f(ze);
      L(() => C(qe, e(N) ? "Reset stack" : "Put back in stack")), Z("click", ze, () => d()("reset")), w(te, ze);
    }, Ys = /* @__PURE__ */ W(() => e(H) < 0 && u() && (e(N) || g0(u())));
    K(ar, (te) => {
      e(Ys) && te(qr);
    });
  }
  Rn(Gn, (te) => Pn?.(te));
  var Wr = v(Gn, 2);
  u0(Wr, Bh(() => e(we), {
    get shown() {
      return e(Vt);
    },
    get corner() {
      return e(We);
    },
    get pinch() {
      return e(_e);
    }
  }));
  var Wa = v(Wr, 2);
  let ka, Yr;
  var ca = f(Wa);
  Rn(ca, (te) => Pn?.(te));
  var kr = v(Wa, 2);
  let Ur, Kr;
  var nn = f(kr);
  Rn(nn, (te) => Pn?.(te));
  var Ca = v(kr, 2);
  let Qn;
  var Ya = f(Ca);
  Rn(Ya, (te) => Pn?.(te)), Kn(tn, (te) => _(q, te), () => e(q)), L(
    (te) => {
      ta = Ke(tn, 1, "glass pane svelte-5g1i2z", null, ta, {
        resting: e(Dt),
        leaving: e(qt),
        still: h(),
        fixing: m()
      }), ve(tn, "aria-label", e(B)), na = Xt(tn, "", na, {
        "--leave": "220ms",
        "touch-action": e(_e) > 1.01 ? "auto" : "none"
      }), la = Ke(mn, 1, "frames svelte-5g1i2z", null, la, { one: e(H) >= 0, moving: e(Rt) !== null }), tr = Xt(mn, "", tr, { inset: `${e(D) ?? ""}px ${e(O) ?? ""}px 84px` }), je = Ke(Gn, 1, "glass actions svelte-5g1i2z", null, je, { narrow: e(j) }), C(yr, te), ka = Ke(Wa, 1, "lane svelte-5g1i2z", null, ka, { narrow: e(j) }), Yr = Xt(Wa, "", Yr, {
        width: "44px",
        left: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(ca, "title", `${e(H) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(ca, "aria-label", e(H) >= 0 ? "Previous in this stack" : "Previous"), ca.disabled = e(H) >= 0 ? e(H) === 0 : !p(), Ur = Ke(kr, 1, "lane svelte-5g1i2z", null, Ur, { narrow: e(j) }), Kr = Xt(kr, "", Kr, {
        width: "44px",
        right: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(nn, "title", `${e(H) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(nn, "aria-label", e(H) >= 0 ? "Next in this stack" : "Next"), nn.disabled = e(H) >= 0 ? e(H) === r().length - 1 : !x(), Qn = Xt(Ca, "", Qn, {
        width: "44px",
        right: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(Ya, "title", e(H) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? gr(e(lt).day, e(j) ? "short" : "long") : ""
    ]
  ), Ct("wheel", tn, Qe), Z("click", ca, () => Sn(-1)), Z("click", nn, () => Sn(1)), Z("click", Ya, Zt), Nr(tn, "clientWidth", (te) => _(z, te)), Nr(tn, "clientHeight", (te) => _(I, te)), w(n, tn), jt();
}
Wt(["click"]);
var V0 = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), J0 = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), Z0 = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Q0 = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function $0(n, t) {
  Ft(t, !0);
  let a = /* @__PURE__ */ Q(null), r = /* @__PURE__ */ Q(!1), s = /* @__PURE__ */ Q(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Jt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = Q0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var p = V0(), x = f(p);
      L(() => C(x, e(s))), w(h, p);
    }, m = (h) => {
      var p = ha(), x = Je(p);
      {
        var b = (k) => {
          var S = J0(), A = f(S);
          L(
            (z) => C(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), w(k, S);
        }, g = (k) => {
          var S = Z0(), A = f(S), z = f(A), I = v(A, 2), T = f(I);
          L(
            (P) => {
              C(z, P), C(T, e(a).command);
            },
            [() => pt(e(a).worklist)]
          ), w(k, S);
        };
        K(x, (k) => {
          e(a).worklist === 0 ? k(b) : k(g, -1);
        });
      }
      w(h, p);
    };
    K(u, (h) => {
      e(s) ? h(d) : e(a) && h(m, 1);
    });
  }
  L(() => {
    i.disabled = e(r), C(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), w(n, l), jt();
}
Wt(["click"]);
var e_ = /* @__PURE__ */ M("<button> </button>"), t_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), n_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), a_ = /* @__PURE__ */ Jn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), r_ = /* @__PURE__ */ Jn('<path d="m4 4 8 8M12 4l-8 8"></path>'), s_ = /* @__PURE__ */ Jn('<circle cx="8" cy="8"></circle>'), o_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), l_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), i_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), c_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function u_(n, t) {
  Ft(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(!1), o = /* @__PURE__ */ Q(null), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null);
  const c = /* @__PURE__ */ W(() => e(r)?.state === "running"), u = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((J) => J.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function m() {
    try {
      const J = await Jt.rebuildStatus();
      _(r, J, !0), _(o, null), J.state === "done" && J.started_at !== e(i) && (_(i, J.started_at, !0), t.oncomplete?.());
    } catch (J) {
      _(o, String(J), !0);
    }
  }
  wn(() => {
    m();
  }), Pt(() => {
    if (!e(c)) return;
    const J = setInterval(m, 700);
    return () => clearInterval(J);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Jt.rebuild(), !0);
    } catch (J) {
      _(o, String(J), !0);
    }
  }
  var p = c_(), x = Je(p), b = f(x), g = f(b), k = v(b, 2);
  {
    var S = (J) => {
      var he = e_();
      let ke;
      var de = f(he);
      L(() => {
        ke = Ke(he, 1, "link svelte-1xjbga", null, ke, { bad: e(r).state === "failed" }), C(de, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", he, () => _(s, !0)), w(J, he);
    };
    K(k, (J) => {
      e(r) && e(r).state !== "idle" && J(S);
    });
  }
  var A = v(x, 2), z = f(A), I = f(z), T = f(I), P = v(I, 2);
  {
    var j = (J) => {
      var he = t_(), ke = f(he);
      L(() => C(ke, e(o))), w(J, he);
    };
    K(P, (J) => {
      e(o) && J(j);
    });
  }
  var D = v(P, 2), O = f(D);
  {
    var N = (J) => {
      var he = fn();
      L(() => C(he, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), w(J, he);
    }, B = (J) => {
      var he = fn("The grid now matches your rules.");
      w(J, he);
    }, U = (J) => {
      var he = fn("This can take a few minutes. You can close this and it carries on.");
      w(J, he);
    };
    K(O, (J) => {
      e(r)?.state === "failed" ? J(N) : e(r)?.state === "done" ? J(B, 1) : e(c) && J(U, 2);
    });
  }
  var q = v(D, 2);
  {
    var ne = (J) => {
      var he = n_(), ke = f(he);
      L(() => C(ke, e(r).error)), w(J, he);
    };
    K(q, (J) => {
      e(r)?.state === "failed" && J(ne);
    });
  }
  var le = v(q, 2);
  Et(le, 21, () => e(r)?.steps ?? [], Da, (J, he) => {
    var ke = l_(), de = f(ke), ie = f(de), _e = f(ie);
    {
      var We = (Xe) => {
        var ot = a_();
        w(Xe, ot);
      }, ge = (Xe) => {
        var ot = r_();
        w(Xe, ot);
      }, Ae = (Xe) => {
        var ot = s_();
        L(() => ve(ot, "r", e(he).state === "running" ? 4 : 2)), w(Xe, ot);
      };
      K(_e, (Xe) => {
        e(he).state === "done" ? Xe(We) : e(he).state === "failed" ? Xe(ge, 1) : Xe(Ae, -1);
      });
    }
    var ce = v(de, 2), we = f(ce), Ze = v(we), tt = f(Ze), Ge = v(ce, 2), Ne = f(Ge), Qe = v(Ge, 2);
    {
      var Me = (Xe) => {
        var ot = o_(), wt = v(f(ot), 2), Ie = f(wt);
        L(
          (Ve) => {
            ot.open = e(he).state === "failed", C(Ie, Ve);
          },
          [() => e(he).log.join(`
`)]
        ), w(Xe, ot);
      };
      K(Qe, (Xe) => {
        e(he).log.length && Xe(Me);
      });
    }
    L(() => {
      Ke(ke, 1, ll(e(he).state), "svelte-1xjbga"), C(we, a[e(he).name] ?? e(he).name), C(tt, `, ${e(he).state ?? ""}`), C(Ne, e(he).seconds === null ? "" : e(he).seconds + " s");
    }), w(J, ke);
  });
  var X = v(le, 2);
  {
    var re = (J) => {
      var he = i_(), ke = v(f(he), 6), de = f(ke);
      L(() => C(de, `python -m photolib.restore_state ${e(u) ?? ""}`)), w(J, he);
    };
    K(X, (J) => {
      e(u) && J(re);
    });
  }
  var ye = v(X, 2), H = f(ye), G = f(H), $ = v(H, 2);
  di($), Kn(A, (J) => _(l, J), () => e(l)), L(() => {
    b.disabled = e(c), C(g, e(c) ? "Applying…" : "Apply to grid"), C(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), C(G, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", b, h), Ct("close", A, () => _(s, !1)), Z("click", A, (J) => J.target === e(l) && _(s, !1)), Z("click", $, () => _(s, !1)), w(n, p), jt();
}
Wt(["click"]);
var d_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Oc = /* @__PURE__ */ M("<option> </option>"), f_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), h_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function v_(n, t) {
  Ft(t, !0);
  let a = se(t, "candidate", 3, null), r = se(t, "saving", 3, !1), s = se(t, "counts", 3, null), o = se(t, "busy", 3, !1);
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
  ], i = {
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
  }, c = {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), m = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), p = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(p) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, I = ea(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const T = `${pt(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${I})`;
    return z > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function b(z, I) {
    const T = { ...a(), [z]: I };
    if (z === "column") {
      const P = i[I] ?? ["="];
      P.includes(T.op) || (T.op = P[0]), T.value = d.has(I) ? 0 : "";
    }
    z === "op" && I === "is null" && (T.value = null), z === "value" && d.has(T.column) && (T.value = Number(I) || 0), t.onedit(T);
  }
  var g = ha(), k = Je(g);
  {
    var S = (z) => {
      var I = d_(), T = f(I), P = f(T), j = v(T, 2);
      L((D) => C(P, `Showing ${D ?? ""}.`), [() => Jo(a()).toLowerCase()]), Z("click", j, function(...D) {
        t.onclear?.apply(this, D);
      }), w(z, I);
    }, A = (z) => {
      var I = h_(), T = f(I), P = f(T), j = f(P);
      j.value = j.__value = "exclude";
      var D = v(j);
      D.value = D.__value = "include";
      var O;
      To(P);
      var N = v(P, 2);
      Et(N, 21, () => l, Da, (ge, Ae) => {
        var ce = Oc(), we = f(ce), Ze = {};
        L(() => {
          C(we, c[e(Ae)]), Ze !== (Ze = e(Ae)) && (ce.value = (ce.__value = e(Ae)) ?? "");
        }), w(ge, ce);
      });
      var B;
      To(N);
      var U = v(N, 2);
      Et(U, 21, () => e(m), Da, (ge, Ae) => {
        var ce = Oc(), we = f(ce), Ze = {};
        L(() => {
          C(we, u[e(Ae)]), Ze !== (Ze = e(Ae)) && (ce.value = (ce.__value = e(Ae)) ?? "");
        }), w(ge, ce);
      });
      var q;
      To(U);
      var ne = v(U, 2);
      {
        var le = (ge) => {
          var Ae = f_();
          L(() => fr(Ae, a().value ?? "")), Z("input", Ae, (ce) => b("value", ce.currentTarget.value)), w(ge, Ae);
        };
        K(ne, (ge) => {
          e(h) && ge(le);
        });
      }
      var X = v(ne, 2), re = f(X);
      re.value = re.__value = "end";
      var ye = v(re);
      ye.value = ye.__value = "0";
      var H;
      To(X);
      var G = v(T, 2), $ = f(G), J = f($), he = f(J), ke = v(J, 2), de = f(ke), ie = v($, 2), _e = f(ie), We = v(ie, 2);
      L(
        (ge, Ae, ce) => {
          O !== (O = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", ao(P, a().decision ?? "exclude")), B !== (B = a().column) && (N.value = (N.__value = a().column) ?? "", ao(N, a().column)), q !== (q = a().op) && (U.value = (U.__value = a().op) ?? "", ao(U, a().op)), H !== (H = ge) && (X.value = (X.__value = ge) ?? "", ao(X, ge)), C(he, e(x)), ve(ke, "title", Ae), C(de, ce), ie.disabled = r(), C(_e, r() ? "Saving…" : e(p) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => lp(a()),
          () => Jo(a())
        ]
      ), Z("change", P, (ge) => b("decision", ge.currentTarget.value)), Z("change", N, (ge) => b("column", ge.currentTarget.value)), Z("change", U, (ge) => b("op", ge.currentTarget.value)), Z("change", X, (ge) => b("at", ge.currentTarget.value)), Z("click", ie, function(...ge) {
        t.onconfirm?.apply(this, ge);
      }), Z("click", We, function(...ge) {
        t.onclear?.apply(this, ge);
      }), w(z, I);
    };
    K(k, (z) => {
      a() && t.screen.rule === !1 ? z(S) : a() && z(A, 1);
    });
  }
  w(n, g), jt();
}
Wt(["click", "change", "input"]);
var g_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), p_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), m_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), __ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function b_(n, t) {
  Ft(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = __(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var g = g_(), k = f(g);
      L(() => C(k, a().length)), w(b, g);
    };
    K(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), m = v(u, 2), h = f(m);
  Et(h, 19, a, (b) => b.id, (b, g, k) => {
    var S = p_(), A = f(S), z = f(A), I = v(A, 2), T = f(I), P = v(I, 2);
    let j;
    var D = f(P), O = v(P, 2), N = f(O), B = v(O, 2), U = f(B), q = v(U, 2), ne = v(q, 2);
    L(
      (le, X, re) => {
        C(z, e(k) + 1), ve(I, "title", e(g).predicate), C(T, le), j = Ke(P, 1, "dec svelte-aof9c2", null, j, { exclude: e(g).decision === "exclude" }), C(D, e(g).decision === "exclude" ? "Exclude" : "Keep"), C(N, `${X ?? ""} files · ${re ?? ""}`), U.disabled = s() || e(k) === 0, ve(U, "aria-label", `Move rule ${e(k) + 1} up`), q.disabled = s() || e(k) === a().length - 1, ve(q, "aria-label", `Move rule ${e(k) + 1} down`), ne.disabled = s(), ve(ne, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => Jo(e(g).term),
        () => pt(e(g).paths),
        () => ea(e(g).bytes)
      ]
    ), Z("click", U, () => t.onmove(e(g), e(k) - 1)), Z("click", q, () => t.onmove(e(g), e(k) + 1)), Z("click", ne, () => t.ondelete(e(g))), w(b, S);
  });
  var p = v(h, 2);
  {
    var x = (b) => {
      var g = m_(), k = v(f(g), 6), S = f(k);
      L((A, z) => C(S, `${A ?? ""} files · ${z ?? ""}`), [
        () => pt(r().paths),
        () => ea(r().bytes)
      ]), w(b, g);
    };
    K(p, (b) => {
      r() && b(x);
    });
  }
  L(() => C(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), w(n, o), jt();
}
Wt(["click"]);
function $o(n) {
  return n.k ?? n.s;
}
function ws(n) {
  const t = n.m ?? [n];
  return {
    key: $o(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function w_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || y_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function y_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Lc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Rl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function x_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function k_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Bd(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Bd(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function S_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return k_(n) + `
` + a;
}
function M_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Yn(n[u.from]) !== Yn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, m, h, p = null, x = !1, b = Ws) {
      (!(d === r && m === s && p === o && x === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = m, o = p, l = x, i = b), n = u, !(r <= 0) && (a = Fo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Xn(t, u, u);
      if (!d) return;
      const m = t[d[0]];
      return c(m) ? null : Ir(n, m.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[Hd(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Xn(t, u, u);
      if (!d) return -1;
      const m = t[d[0]];
      return (m.top < u ? t[d[0] + 1] ?? m : m).from;
    },
    step: (u, d, m, h) => E_({ rows: t, items: n, width: r, look: s }, u, d, m, h)
  };
}
function Hd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function E_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Hd(n, s);
  let m;
  if (o === "ArrowUp") m = d - 1;
  else if (o === "ArrowDown") m = d + 1;
  else if (o === "PageUp") m = Math.min(d - 1, g(n[d].top - l));
  else if (o === "PageDown") m = Math.max(d + 1, g(n[d].top + l));
  else return null;
  const h = pr(n[d], t, a, r)[s - n[d].from], p = i ?? h.x + h.w / 2;
  if (m < 0 || m >= n.length) return { at: s, goal: p };
  const x = (k) => Math.max(k.x - p, p - k.x - k.w, 0);
  return { at: pr(n[m], t, a, r).reduce(
    (k, S) => x(S) < x(k) ? S : k
  ).index, goal: p };
  function g(k) {
    return Xn(n, k, k)[0];
  }
}
function T_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: g }, k) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: g, end: Math.max(g, Math.min(t, n[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const m = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const g = { year: b.year, y: p, tall: u + (b === m ? 12 * c : 0), slots: Array(12).fill(null) }, k = b === m ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const A = Number(S.day.slice(5, 7)) - 1, z = l ? 11 - A : A;
      g.slots[z] = { ...S, y: p + c + z * k, tall: k };
    }
    return p += g.tall, g;
  }), pitch: c, named: d, newest: l };
}
function Pl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var A_ = /* @__PURE__ */ M("<b> </b>"), R_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), P_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function z_(n, t) {
  Ft(t, !0);
  let a = se(t, "months", 19, () => []), r = se(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ Q(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ Q(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ Q(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Q(
    null
    // the year that is open
  );
  const m = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ W(() => T_(a(), e(m), e(l), e(d))), p = /* @__PURE__ */ W(() => e(h).rungs), x = /* @__PURE__ */ W(() => e(i) === null || !e(p).length ? null : Pl(e(h), e(i))), b = /* @__PURE__ */ W(() => {
    const N = Array.from({ length: 12 }, (B, U) => sv(`2001-${String(U + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? N.reverse() : N;
  });
  Pt(() => {
    const N = e(o)?.slice(0, 4);
    if (e(c) || !N) return;
    const B = setTimeout(() => _(d, N, !0), s);
    return () => clearTimeout(B);
  });
  let g = null;
  Pt(() => {
    r() || !a().length || (g = null, bn(S));
  });
  function k({ day: N, top: B }) {
    window.scrollTo(0, B), g = { day: N, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const N = g ? g.day : t.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, N, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), wn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const A = (N) => Math.max(0, Math.min(e(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function z(N) {
    N.button !== 0 || !e(p).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), _(c, !0), _(i, A(N), !0), k(Pl(e(h), e(i))));
  }
  function I(N) {
    const B = e(i);
    _(i, A(N), !0), e(c) && e(i) !== B && k(Pl(e(h), e(i)));
  }
  function T(N) {
    _(c, !1), _(i, null), N.pointerType !== "mouse" && _(u, !1);
  }
  function P() {
    e(c) || (_(u, !1), _(i, null));
  }
  var j = P_();
  let D, O;
  Et(j, 21, () => a().length > 1 ? e(p) : [], (N) => N.year, (N, B) => {
    const U = /* @__PURE__ */ W(() => e(o)?.startsWith(e(B).year));
    var q = R_();
    let ne, le;
    var X = f(q);
    let re;
    var ye = f(X), H = v(X, 2);
    Et(H, 17, () => e(B).slots, Da, (G, $, J) => {
      var he = A_();
      let ke;
      Xt(he, "", {}, { "--slot": J + 1 });
      var de = f(he);
      L(
        (ie) => {
          ke = Ke(he, 1, "svelte-13u5rpl", null, ke, ie), C(de, e($) ? e(b)[J] : "");
        },
        [
          () => ({
            none: !e($),
            here: e(U) && e($)?.day.startsWith(e(o).slice(0, 7)),
            aim: e($) && e($).day === e(x)?.day
          })
        ]
      ), w(G, he);
    }), L(
      (G, $) => {
        ne = Ke(q, 1, "rung svelte-13u5rpl", null, ne, { open: e(h).named && e(B).year === e(d) }), le = Xt(q, "", le, { "--y": `${e(B).y ?? ""}px` }), re = Ke(X, 1, "svelte-13u5rpl", null, re, G), C(ye, $);
      },
      [
        () => ({
          here: e(U),
          aim: e(x)?.day.startsWith(e(B).year)
        }),
        () => e(B).year.slice(2)
      ]
    ), w(N, q);
  }), L(() => {
    D = Ke(j, 1, "edge svelte-13u5rpl", null, D, { using: e(u) }), ve(j, "hidden", r()), O = Xt(j, "", O, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ct("pointerenter", j, () => _(u, !0)), Z("pointerdown", j, z), Z("pointermove", j, I), Z("pointerup", j, T), Ct("pointercancel", j, T), Ct("pointerleave", j, P), Nr(j, "clientHeight", (N) => _(l, N)), w(n, j), jt();
}
Wt(["pointerdown", "pointermove", "pointerup"]);
const as = 640, O_ = as * as / 2, ir = 32, Cc = 24, Nc = 8, L_ = 3, C_ = 15e3, N_ = 2, I_ = 4, D_ = 80;
function F_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let m = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), b = 0, g = 0, k = 0, S = 0, A = !1, z = !1;
  function I(B) {
    if (!z) {
      m = B.slice(0, ir * (A ? s.length : Cc)), h = new Set(m);
      for (let U = m.length - 1; U >= 0; U--) {
        const q = o.get(m[U]);
        q !== void 0 && (o.delete(m[U]), o.set(m[U], q));
      }
      T();
    }
  }
  function T() {
    const B = performance.now();
    for (; !z && k < L_ && u.length < Nc * 2; ) {
      const U = [];
      for (const q of m)
        if (!(o.has(q) || i.has(q) || B - (c.get(q) ?? -1 / 0) < C_) && U.push(q) === Nc)
          break;
      if (!U.length) return;
      for (const q of U) i.add(q);
      P(U);
    }
  }
  async function P(B) {
    k++;
    try {
      const U = await fetch("/g?l=" + B.join("."));
      if (!U.ok) throw new Error(String(U.status));
      const q = new Uint8Array(await U.arrayBuffer());
      let ne = B.length;
      B.forEach((le, X) => {
        if (q[X] !== 1) {
          c.set(le, performance.now()), i.delete(le);
          return;
        }
        u.push({ hash: le, data: q.subarray(ne, ne += O_) });
      });
    } catch {
      for (const U of B)
        c.set(U, performance.now()), i.delete(U);
    }
    k--, !z && (u.length && !S && (S = requestAnimationFrame(O)), T());
  }
  function j() {
    for (; !A; ) D();
    if (l.length) return l.pop();
    for (const [B, U] of o)
      if (!(h.has(B) || p.has(B)))
        return o.delete(B), U;
    return null;
  }
  function D() {
    const B = n.createTexture();
    if (n.bindTexture(r, B), n.texStorage3D(r, 1, t, as, as, ir), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(B), A = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const U = s.push(B) * ir - ir;
    for (let q = ir - 1; q >= 0; q--) l.push(U + q);
    A = s.length === Cc;
  }
  function O() {
    if (S = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const B = performance.now() + 2;
    for (; u.length && d.length < I_ && performance.now() < B; ) {
      for (let U = 0; U < N_ && u.length; ) {
        const { hash: q, data: ne } = u.shift();
        if (i.delete(q), !h.has(q)) continue;
        const le = j();
        if (le === null) {
          c.set(q, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(le / ir)]), n.compressedTexSubImage3D(r, 0, 0, 0, le % ir, as, as, 1, t, ne), o.set(q, le), x.add(q), U++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(O)), x.size && !g && (g = setTimeout(N, Math.max(0, b + D_ - performance.now()))), T();
  }
  function N() {
    g = 0, b = performance.now();
    const B = x;
    x = /* @__PURE__ */ new Set(), a(B);
  }
  return {
    SIDE: as,
    want: I,
    /** Where a photograph's is, or null. */
    find(B) {
      const U = o.get(B);
      return U === void 0 ? null : { texture: s[Math.floor(U / ir)], layer: U % ir };
    },
    /** These stay where they are until something else is pinned. */
    pin(B) {
      p = B;
    },
    stop() {
      z = !0, cancelAnimationFrame(S), clearTimeout(g), u.length = 0, o.clear();
    }
  };
}
const Tr = 256, Ic = Tr * Tr / 2, j_ = 0.9, ys = 256, B_ = 128, H_ = 64, Dc = 2, q_ = 2, W_ = 5e3, Y_ = 8, U_ = 16, K_ = 4, G_ = 5, Fc = 1, jc = [4, 4, 4, 4, 3, 2], zl = 21, ji = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, X_ = 12, V_ = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform float from; // how far down each arrangement is
uniform float to;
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
  vec4 box = mix(here + vec4(0.0, from, 0.0, 0.0), there + vec4(0.0, to, 0.0, 0.0), turn);
  float drawn = mix(parts.x, parts.y, turn);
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
  // As glide.js has it.
  seen = look.w == 0.0 ? 1.0 : smoothstep(0.0, 1.0, (look.w < 0.0 ? 1.0 - turn : turn) * 1.3 - 0.3);
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, J_ = `#version 300 es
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
uniform highp float side; // of the pictures
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
out vec4 ink;
// The pictures have no smaller copies of themselves, so where one is drawn well under its own
// size a pixel is the mean of four looks at it. One look would leave gaps, and they shimmer
// as the picture shrinks.
vec3 picture() {
  highp vec2 across = dFdx(at.xy);
  highp vec2 down = dFdy(at.xy);
  highp float most = max(length(across), length(down)) * side;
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
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function ri(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Bc(n, t, { x: a, y: r, w: s, h: o }) {
  return Ci(n, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: a + s * (1 - l.s) / 2,
      y: r - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const si = (n) => n > Tr * j_;
function Z_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Fc) : t * Fc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Q_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, V_], [n.FRAGMENT_SHADER, J_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function $_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Q_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = [];
  let p = 0, x = !1, b = !1;
  r.useProgram(o);
  const g = (Ie) => r.getUniformLocation(o, Ie), k = g("size"), S = g("from"), A = g("to"), z = g("turn"), I = g("spread"), T = g("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ie of jc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const j = F_(r, l, (Ie) => {
    for (const Ve of Ie) _e.has(Ve) && (ge = !0);
    ge && t.arrived();
  }), D = [];
  let O = 0, N = !1, B = 0, U = 0;
  function q() {
    for (; !b && !x && !N && O < Dc && O + D.length < Dc + q_; ) {
      const Ie = t.next(H_);
      if (!Ie.length) break;
      for (const Ve of Ie) d.add(Ve);
      le(Ie);
    }
    b || O || D.length || (m.size && !x && !U && B < Y_ && (U = setTimeout(ne, W_ * 2 ** Math.min(B++, 4))), t.idle());
  }
  function ne() {
    clearTimeout(U), U = 0, N = !1;
    for (const Ie of m) d.delete(Ie);
    m.clear(), q();
  }
  async function le(Ie) {
    O++;
    try {
      const Ve = await fetch("/g?s=" + Ie.join("."));
      if (!Ve.ok) throw new Error(String(Ve.status));
      const fe = new Uint8Array(await Ve.arrayBuffer()), me = Ie.filter((Ee, Fe) => fe[Fe] === 1);
      me.length && (D.push({ hashes: me, data: fe.subarray(Ie.length) }), B = 0), Ie.forEach((Ee, Fe) => fe[Fe] === 1 || m.add(Ee));
    } catch {
      for (const Ve of Ie) m.add(Ve);
      N = !0;
    }
    O--, !b && (D.length && ye(), q());
  }
  const X = [];
  let re = 0;
  function ye() {
    !re && !b && (re = requestAnimationFrame(H));
  }
  function H() {
    if (re = 0, b) return;
    for (; X.length && r.getSyncParameter(X[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(X.shift());
    const Ie = performance.now() + 2;
    let Ve = !1;
    for (; D.length && !x && X.length < K_ && performance.now() < Ie; ) {
      const fe = D[0], me = p % ys;
      if (me === 0 && !G()) break;
      const Ee = Math.min(U_, fe.hashes.length, ys - me);
      r.bindTexture(i, h[Math.floor(p / ys)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        me,
        Tr,
        Tr,
        Ee,
        l,
        fe.data.subarray(0, Ee * Ic)
      );
      for (const Fe of fe.hashes.splice(0, Ee))
        u.set(Fe, p++), ie.has(Fe) && (ge = !0);
      fe.data = fe.data.subarray(Ee * Ic), fe.hashes.length || D.shift(), X.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ve = !0;
    }
    x && (D.length = 0), Ve && t.arrived(), D.length && ye(), q();
  }
  function G() {
    if (h.length >= B_)
      return x = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Tr, Tr, ys), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let $ = 0, J = 0, he = 0, ke = 0, de = !0;
  const ie = /* @__PURE__ */ new Set(), _e = /* @__PURE__ */ new Set();
  let We = /* @__PURE__ */ new Set(), ge = !1, Ae = "";
  function ce() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === Ae && !de) return !1;
    Ae = Ie;
    const { rim: Ve, ink: fe, drops: me, shine: Ee, dim: Fe } = ji[Ae];
    return r.uniform1f(g("px"), ke), r.uniform4fv(g("rim"), Ve), r.uniform3fv(g("shadow"), fe), r.uniform3fv(g("drops"), me), r.uniform1f(g("shine"), Ee), r.uniform1f(g("dim"), Fe), !0;
  }
  function we(Ie, Ve, fe) {
    Ve === J && Ie === he && fe === ke || (J = Ve, he = Ie, ke = fe, a.width = Math.round(Ie * fe), a.height = Math.round(Ve * fe), a.style.width = Ie + "px", a.style.height = Ve + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), de = !0);
  }
  function Ze({ rows: Ie, items: Ve, width: fe, look: me, top: Ee, upward: Fe, vh: at, whole: vt, between: At }) {
    if (b || fe <= 0) return;
    const oe = window.devicePixelRatio || 1, ee = Math.min(at * G_, Math.ceil(vt), Math.floor(c / oe));
    if (a.hidden = ee <= 0, a.hidden) return;
    we(fe, ee, oe), ce() && (de = !0);
    const Te = Z_(Ee, at, J, vt, Fe), De = Ee - $ < at * (Fe ? 2 : 0.25) && $ > 0 || $ + J - Ee - at < at * (Fe ? 0.25 : 2) && $ + J < vt;
    if (!de && (!De || Te === $)) return;
    de = !1, $ = Te, a.style.transform = "translateY(" + $ + "px)";
    const ct = [], yt = At($, $ + J);
    for (let Le = yt ? yt[0] : 0; yt && Le <= yt[1]; Le++) {
      const { top: ut, height: gt } = Ie[Le];
      for (const { index: St, x: ft, w: V, dy: be } of pr(Ie[Le], Ve, fe, me)) {
        const Be = { x: ft, y: ut + be, w: V, h: gt - be };
        ct.push({ index: St, a: Be, b: Be, fade: 0 });
      }
    }
    const He = tt(ct, Ve, me, $, $);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Ge(He);
  }
  function tt(Ie, Ve, fe, me, Ee) {
    const Fe = ke;
    ie.clear(), _e.clear(), We = /* @__PURE__ */ new Set(), ge = !1;
    const at = [[], []];
    let vt = 0;
    const At = (De, ct, yt, He, Le, ut, gt) => {
      let St = u.get(De.s);
      St === void 0 && (ie.add(De.s), St = u.get(ct.s), De = ct);
      let ft = St === void 0 ? null : h[Math.floor(St / ys)], V = St === void 0 ? -1 : St % ys;
      const be = si(Math.max(He.w, He.h, Le.w, Le.h) * Fe);
      if (ut <= 0 && (be || St === void 0)) {
        const Ce = j.find(De.s);
        Ce && ({ texture: ft, layer: V } = Ce), be && (Ce ? We : _e).add(De.s);
      }
      const [Be, $e] = ri(De, He.w, He.h), [mt, _t] = He === Le ? [Be, $e] : ri(De, Le.w, Le.h), lt = at[gt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Tt = lt.get(ft);
      Tt || lt.set(ft, Tt = []), Tt.push(
        He.x * Fe,
        (He.y - me) * Fe,
        He.w * Fe,
        He.h * Fe,
        Le.x * Fe,
        (Le.y - Ee) * Fe,
        Le.w * Fe,
        Le.h * Fe,
        Be,
        $e,
        mt,
        _t,
        V,
        (ut < 0 ? 3 : 5) * Fe,
        ut,
        gt,
        yt[0],
        yt[1],
        yt[2],
        Math.min(He.shown ?? He.h, He.h) * Fe,
        Math.min(Le.shown ?? Le.h, Le.h) * Fe
      ), vt++;
    };
    for (const { index: De, a: ct, b: yt, fade: He } of Ie) {
      const Le = Ve[De], ut = u.has(Le.s) ? [0, 0, 0] : t.colour(Le);
      if (!ut) {
        ie.add(Le.s);
        continue;
      }
      const gt = oo(fe, Le);
      if (At(Le, Le, ut, ct, yt, gt.length ? 0 : -1, He), !gt.length) continue;
      const St = Bc(fe, gt.length, ct), ft = ct === yt ? St : Bc(fe, gt.length, yt);
      gt.forEach((V, be) => At(V, Le, ut, St[be], ft[be], be + 1, He));
    }
    for (const De of at) De.reverse();
    const oe = new Float32Array(vt * zl);
    let ee = 0;
    for (const De of at.flat())
      for (const ct of De?.values() ?? [])
        oe.set(ct, ee), ee += ct.length;
    const Te = at.map(
      (De) => De.filter(Boolean).map(
        (ct) => [...ct].map(([yt, He]) => ({ texture: yt, floats: He.length }))
      )
    );
    return { data: oe, passes: Te };
  }
  function Ge({ passes: Ie }) {
    let Ve = 0;
    for (const fe of Ie)
      for (const me of fe) {
        fe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, X_ * ke), Ne(Ve, me.reduce((Ee, { floats: Fe }) => Ee + Fe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Ee, floats: Fe } of me)
          r.bindTexture(i, Ee), r.uniform1f(T, h.includes(Ee) ? Tr : j.SIDE), Ne(Ve, Fe), Ve += Fe;
      }
  }
  function Ne(Ie, Ve) {
    let fe = Ie * 4;
    jc.forEach((me, Ee) => {
      r.vertexAttribPointer(Ee, me, r.FLOAT, !1, zl * 4, fe), fe += me * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ve / zl);
  }
  const Qe = r.createBuffer();
  let Me = null;
  function Xe(Ie, Ve, fe, { width: me, top: Ee, vh: Fe }) {
    if (b) return;
    const at = window.devicePixelRatio || 1;
    a.hidden = !1, we(me, Math.max(J, Fe), at), (Ee < $ || Ee + Fe > $ + J) && ($ = Ee < $ ? Ee : Ee + Fe - J, a.style.transform = "translateY(" + $ + "px)"), ce(), de = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Me?.near !== Ie.near || ge) && (Me = { near: Ie.near, set: tt(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Me.set.data, r.STATIC_DRAW), j.pin(We)), r.uniform1f(S, (Ve[0] + Ee - $) * at), r.uniform1f(A, (Ve[1] + Ee - $) * at), r.uniform1f(z, fe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor(($ + J - Ee - Fe) * at), a.width, Math.ceil(Fe * at) + 1), Ge(Me.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Me = null, j.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(z, 0), de = !0;
  }
  function wt() {
    b = !0, clearTimeout(U), cancelAnimationFrame(re), D.length = 0, u.clear(), j.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (wt(), t.lost());
  }), n.prepend(a), {
    paint: Ze,
    glide: Xe,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => We.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      B = 0, N ? ne() : q();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      de = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ge && (de = !0), ge;
    },
    destroy() {
      wt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const On = 8, $r = 18, Er = 5, el = 24, eb = 3, tb = 380, Hc = 50, nb = 16, qd = (n, t, a) => n + (t - n) * a;
function Ol(n, t, a, r, s = () => 0) {
  return Ci(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = qd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const zs = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, qc = /* @__PURE__ */ new Map();
function ab(n, t) {
  const a = `${n} ${t}`;
  let r = qc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = ji[n];
  r = document.createElement("canvas"), r.width = Math.round((el * 2 + 1) * t), r.height = Math.round((On * 2 + $r + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(On - u, On - u, el * 2 + 1 - (On - u) * 2, 200, Er + u);
  };
  c(0), i.fillStyle = zs(o);
  for (const [u, d, m] of [l.slice(3), l.slice(0, 3)])
    m && (i.shadowColor = zs(o, m), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = zs(s, s[3]), i.fill(), qc.set(a, r), r;
}
function rb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let h = 0;
  function p(T) {
    T && u.add(T), h ||= requestAnimationFrame((P) => {
      h = 0;
      for (const O of d) O.draw(P);
      const j = performance.now() + eb, D = [...u].map((O) => ({ one: O, near: a(O.el) }));
      D.sort((O, N) => Number(N.near) - Number(O.near));
      for (const { one: O, near: N } of D) {
        if (!N && performance.now() > j) break;
        u.delete(O), O.draw(P);
      }
      (u.size || d.size) && p();
    });
  }
  function x(T, P) {
    s.set(T, P), s.size > r && s.delete(s.keys().next().value);
  }
  function b(T) {
    const P = o.get(T);
    o.delete(T);
    for (const j of P ?? []) j.came(T);
  }
  function g() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [P, j] of T)
        j ? x(P, j) : o.has(P) && k(P), s.has(P) && b(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        k(T), s.has(T) && b(T);
    }, i;
  }
  function k(T) {
    if (l.has(T)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = n(T), P.complete && P.naturalWidth) {
      x(T, P);
      return;
    }
    l.set(T, P);
    const j = (D) => {
      l.get(T) === P && (l.delete(T), D && x(T, P), b(T));
    };
    P.decode().then(() => j(!0), () => j(!1));
  }
  function S(T) {
    const P = s.get(T);
    return P ? (s.delete(T), s.set(T, P), !0) : !1;
  }
  function A(T, P, j = null) {
    let D = T.filter((N) => !S(N));
    const O = D.length && j ? g() : null;
    O || D.forEach(k), D = D.filter((N) => !s.has(N));
    for (const N of D)
      o.has(N) || o.set(N, /* @__PURE__ */ new Set()), o.get(N).add(P);
    return O && O.postMessage({ need: D, list: j() }), D;
  }
  function z(T, P) {
    const j = o.get(T);
    j?.delete(P), !(!j || j.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function I() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const P = T.getContext("2d", { willReadFrequently: !0 }), j = /* @__PURE__ */ new Set();
    let D = null, O = !1, N = 0, B = 0, U = [], q = [];
    const ne = { el: T, came: le, draw: X };
    function le(H) {
      j.delete(H), j.size || p(ne);
    }
    function X(H, G = !1) {
      if (!D) return;
      const { frames: $, w: J, h: he, look: ke, tint: de } = D;
      let ie = !1;
      q = $.map((Ne, Qe) => {
        const Me = Math.min(1, Math.max(0, (H - B - Hc - (Qe + 1) * nb) / tb));
        return ie ||= Me < 1 && U[Qe] !== N, qd(U[Qe] ?? 0, N, 1 - (1 - Me) ** 3);
      }), ie ? d.add(ne) : d.delete(ne);
      const _e = window.devicePixelRatio || 1, We = Ol(ke, $.length, J, he, () => 1), ge = Math.ceil(On - We[We.length - 1].y), Ae = Math.round((J + On * 2) * _e), ce = Math.round((ge + $r) * _e);
      (T.width !== Ae || T.height !== ce) && (T.width = Ae, T.height = ce, T.style.width = J + On * 2 + "px", T.style.height = ge + $r + "px", T.style.top = -ge + "px", T.style.left = -On + "px");
      const we = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ze = O ? getComputedStyle(T).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, Ae, ce), P.setTransform(_e, 0, 0, _e, On * _e, ge * _e);
      const tt = Ol(ke, $.length, J, he, (Ne) => q[Ne]);
      for (let Ne = tt.length - 1; Ne >= 0; Ne--)
        re(tt[Ne], $[Ne], de, Ne + 1, we, _e, Ze, G);
      if (G) return;
      const Ge = P.createLinearGradient(0, Er - 1, 0, $r);
      Ge.addColorStop(0, "rgb(0 0 0 / 0)"), Ge.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = Ge, P.fillRect(-On, Er - 1, J + On * 2, $r), P.globalCompositeOperation = "source-over";
    }
    function re({ x: H, y: G, w: $, h: J }, he, ke, de, ie, _e, We, ge) {
      const { shine: Ae, dim: ce, rim: we } = ji[ie];
      if (ge) {
        const Xe = (ot, wt) => {
          P.beginPath(), P.roundRect(H - ot, G - ot, $ + ot * 2, $r - G + Er * 2, Er + ot), P.fillStyle = wt, P.fill();
        };
        Xe(1, zs(we, we[3])), Xe(0, zs(ke.map((ot) => ot * (1 - ce * de))));
        return;
      }
      const Ze = ab(ie, _e), tt = Math.min(el, $ / 2 + On) * _e, Ge = Math.min(J, $r - G), Ne = (Xe, ot, wt, Ie, Ve) => P.drawImage(Ze, Xe, 0, ot, Ve * _e, wt, G - On, Ie, Ve);
      Ne(0, tt, H - On, tt / _e, On + Ge), Ne(el * _e, _e, H - On + tt / _e, $ + On * 2 - tt * 2 / _e, On + 1), Ne(Ze.width - tt, tt, H + $ + On - tt / _e, tt / _e, On + Ge);
      const Qe = (Xe = 0) => P.roundRect(H, G + Xe, $, Ge + Er, [Er, Er, 0, 0]);
      P.save(), P.beginPath(), Qe(), P.fillStyle = zs(ke), P.fill(), P.clip();
      const Me = s.get(he.s);
      if (Me) {
        const [Xe, ot] = ri({ w: Me.width, h: Me.height }, $, J), [wt, Ie] = [Me.width * Xe, Me.height * ot], [Ve, fe] = [(Me.width - wt) / 2, (Me.height - Ie) / 2];
        P.drawImage(Me, Ve, fe, wt, Ie * Ge / J, H, G, $, Ge);
      }
      P.globalAlpha = We ? 0.5 : ce * de, P.fillStyle = We || "#000", P.fillRect(H, G, $, Ge), Ae && (P.beginPath(), Qe(), Qe(1), P.globalAlpha = Ae, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function ye() {
      for (const H of j) z(H, ne);
      j.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(H, G, $, J, he, ke = null) {
        ye(), D = { frames: H, w: G, h: $, look: J, tint: he ?? [0.12, 0.12, 0.14] }, T.hidden = !1, m.add(ne), [N, B, U] = [0, 0, H.map(() => 0)];
        for (const de of A(H.map(({ s: ie }) => ie), ne, ke)) j.add(de);
        X(performance.now(), j.size > 0);
      },
      /** The cover is another size. */
      resize(H, G) {
        D && (Object.assign(D, { w: H, h: G }), X(performance.now()));
      },
      hide() {
        D && (ye(), D = null, O = !1, T.hidden = !0, m.delete(ne), u.delete(ne), d.delete(ne));
      },
      /** Pointed at, or not any more. */
      open(H) {
        !D || N === Number(H) || ([U, N, B] = [q, Number(H), performance.now()], H || (B -= Hc), d.add(ne), p(ne));
      },
      /** Selected, or not any more. */
      wash(H) {
        O !== H && (O = H, D && p(ne));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!D) return /* @__PURE__ */ new Map();
        const H = Ol(D.look, D.frames.length, D.w, D.h, (G) => q[G]);
        return new Map(D.frames.map(({ id: G }, $) => [G, H[$]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, P = !1) {
      if (!T.length && !i) return;
      const D = T.flatMap((O) => O.close ? O.list : []).slice(0, r / 2).reverse().filter((O) => !S(O)).reverse();
      g()?.postMessage({ lists: T.map(({ list: O }) => O), needs: D, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((P) => {
        const j = /* @__PURE__ */ new Set(), D = {
          came(O) {
            j.delete(O), j.size || P();
          }
        };
        for (const O of A(T, D)) j.add(O);
        j.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of m) p(T);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const sb = 1.35, ob = 1.55, lb = 1.1, ib = 25, cb = 15;
function ub({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? ib : cb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, m = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(m) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: m };
}
function Wc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Ni.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? ob : sb));
  return a ? l.find((i) => s(a(i), a(n)) >= lb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Yc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function db(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function fb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function hb(n, t, a, r) {
  const s = (b, g) => {
    const k = b.rows[g];
    return pr(k, b.items, b.width, b.look).map(({ index: S, x: A, w: z, dy: I }) => ({
      index: S,
      x: A,
      y: k.top + I,
      w: z,
      h: k.height - I,
      top: k.top
    }));
  }, o = Xn(n.rows, ...a), l = Xn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = gb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), m = [], h = ({ x: b, w: g }) => b + g <= 0 || b >= n.width, p = (b, [g, k]) => b.top + b.height >= g && b.top <= k;
  for (const [b, g] of u) {
    if (!p(n.rows[b], a) && !p(t.rows[g], r)) continue;
    const k = s(n, b), S = s(t, g), A = Math.max(k[0].index, S[0].index), z = Math.min(k[k.length - 1].index, S[S.length - 1].index), I = (T, P) => T[P - T[0].index];
    for (const T of k) {
      const { index: P } = T, j = P >= A && P <= z, D = P < A ? A : z, O = j ? I(S, P) : Uc(T, I(k, D), I(S, D));
      m.push({ index: P, a: T, b: O, only: j ? 0 : -1, fade: j || h(O) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: P } = T;
      if (P >= A && P <= z) continue;
      const j = P < A ? A : z, D = Uc(T, I(S, j), I(k, j));
      m.push({ index: P, a: D, b: T, only: 1, fade: h(D) ? 0 : 1 });
    }
  }
  const x = (b, g, k, S, A) => {
    const [z, I] = tl(b.rows, i, c);
    for (let T = z; T <= I; T++) {
      if (S.has(T) || !p(b.rows[T], k)) continue;
      const P = pb(b, g, S, T);
      for (const j of s(b, T)) {
        const D = P(j);
        m.push({ index: j.index, a: A < 0 ? j : D, b: A < 0 ? D : j, only: A, fade: A });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), m;
}
function tl(n, t, a) {
  const r = (s) => {
    let o = 0, l = n.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      n[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(t), r(a - 1)];
}
function vb(n, t, a) {
  let [r] = tl(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function gb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = tl(n, a, r), [c, u] = tl(t, a, r), d = [];
  for (let p = l, x = c; p <= i && x <= u; ) {
    const b = Math.min(n[p].to, t[x].to) - Math.max(n[p].from, t[x].from), g = Math.abs(n[p].top + n[p].height / 2 - s);
    b > 0 && d.push({ i: p, j: x, worth: b / (1 + 2 * g / o) }), n[p].to < t[x].to ? p++ : x++;
  }
  d.sort((p, x) => x.worth - p.worth);
  const m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: p, j: x } of d)
    m.has(p) || h.has(x) || (m.set(p, x), h.set(x, p));
  return { ofA: m, ofB: h };
}
function Uc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function pb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let p = r + h; n.rows[p] && Math.abs(p - r) < 12; p += h)
      if (a.has(p)) return { here: o(n.rows[p]), there: o(t.rows[a.get(p)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, m = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + m - i, top: h.top + m - i });
}
const Kc = 2500, mb = 6e4, _b = 1500, Gc = 2, bb = 200, Xc = 0.5, wb = 2, yb = 2, xb = 3e3, kb = 4, Vc = 1, Ll = 2, Jc = 4, Sb = 3e7, Ro = 1.2, Po = 110, Mb = 40, Eb = 2200, Zc = 120, Tb = 450, Ab = 4, Rb = 80, Qc = 150, Pb = 900, zb = 4, Ob = 400, xs = 8, Lb = 12, Cb = 4, Nb = 48, $c = 4, eu = 1, Ib = 200, En = /* @__PURE__ */ new WeakMap();
function Db(n) {
  return En.get(n).photo.getBoundingClientRect();
}
function Fb(n) {
  const { cards: t, photo: a, deck: r } = En.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function jb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const m = rb({
    address: tc,
    online: gn,
    seen: (y) => lt.has(Number(y.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let h = 0;
  const p = [];
  let x = 0, b = null, g = a.look ?? "plain", k = g, S = a.order ?? null, A = a.beside ?? !1, z = a.tall ?? Ws, I = Ps(z), T = 0, P = null, j = null, D = null, O = null, N = !1, B = !1, U = 0, q = 0, ne = 0, le = a.onState || (() => {
  }), X = !0, re = 0, ye = !1, H = !1, G = null, $ = !1;
  const J = () => N || p.length > 0;
  function he(y) {
    y.length && !r.length && (x = Math.max(x, Yn(y[0])));
    for (const E of y) (Yn(E) <= x ? r : p).push(E);
    a.folded?.(p.length ? Yn(p[0]) : null, b);
  }
  function ke(y) {
    if (U <= 0) return;
    const E = s.length, F = je ? je.began : I;
    if (h = Fo(s, r, h, U, y, g, S, A, F), s.length > E) {
      const Y = s[s.length - 1];
      T = Y.top + Y.height + Ln;
      for (const ae of s.slice(E)) o.push(...Ml(ae, r, U, g));
    }
    ie();
  }
  function de() {
    const y = b ? b.reduce((ae, pe) => ae + (pe.t <= x ? pe.tiles : 0), 0) : j;
    if (y === null || J() || U <= 0 || h >= y) return 0;
    const E = s.length ? h / s.length : Math.max(1, U / I), F = s.length ? T / s.length : I + Ln, Y = Math.round((y - h) / E * F);
    return Math.max(0, Math.min(Y, Sb - T));
  }
  function ie() {
    n.style.height = T + de() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function _e() {
    return window.scrollY - n.offsetTop;
  }
  function We(y) {
    for (const ae of [c, i])
      for (let pe = ae.length - 1; pe >= 0; pe--)
        if (ae[pe].classList.contains("stacked") === y) return ae.splice(pe, 1)[0];
    const E = document.createElement("div");
    E.className = y ? "tile stacked" : "tile", E.tabIndex = -1;
    const F = document.createElement("div");
    F.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => {
      En.get(E).thumbed = !0, Ve(E);
    }), Y.addEventListener("error", () => E.classList.add("missing")), F.appendChild(Y), E.appendChild(F), En.set(E, { img: Y, photo: F, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(E), E;
  }
  function ge(y, E, F = !1) {
    const Y = En.get(E);
    for (const ae of [Y.img, ...Y.cards.map((pe) => pe.firstChild)])
      ae.complete || ae.removeAttribute("src");
    if (Ie(Y), Y.deck?.hide(), Y.asked = Y.thumbed = !1, E.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", l.delete(y), _t.delete(y), Y.kept = F && !E.contains(document.activeElement), Y.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function Ae(y) {
    const E = En.get(y);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((Y) => Y.firstChild.complete) && y.classList.add("dealt");
  }
  function ce(y, E) {
    const F = En.get(y);
    for (!d && !F.deck && (F.deck = m.create(), y.insertBefore(F.deck.el, F.photo)); d && F.cards.length < E; ) {
      const Y = document.createElement("div");
      Y.className = "print", Y.hidden = !0;
      const ae = document.createElement("img");
      ae.decoding = "async", ae.draggable = !1, ae.fetchPriority = "low", ae.addEventListener("load", () => {
        Y.classList.add("in"), Ae(y);
      }), ae.addEventListener("error", () => Ae(y)), Y.appendChild(ae), y.insertBefore(Y, y.firstChild), Y.style.setProperty("--deep", String(F.cards.length + 1)), F.cards.push(Y);
    }
    F.tally || (F.tally = document.createElement("span"), F.tally.className = "tally-chip", F.tally.textContent = "0", F.photo.appendChild(F.tally));
  }
  function we(y, E, F, Y, ae, pe) {
    const Se = En.get(y);
    F.length && ce(y, F.length), y.classList.remove("dealt"), Se.frames = d ? F : [], Se.w = Y, Se.h = ae, !d && F.length && Se.deck.show(F, Y, ae, g, He(E), pe && !ee ? null : () => Ue(Number(y.dataset.index)));
    for (const Ye of Se.cards)
      Ye.hidden || (Ye.hidden = !0, Ye.className = "print");
    Se.tally && (Se.tally.firstChild.data = String(E.n));
  }
  function Ze(y, E) {
    const F = Ci(g, y.frames.length, y.w, y.h);
    y.frames.forEach((Y, ae) => {
      const pe = y.cards[ae];
      pe.dataset.id = String(Y.id), pe.className = E ? "print" : "print prompt", pe.style.setProperty("--rest", Fe(F[ae].rest)), pe.style.setProperty("--open", Fe(F[ae].open)), pe.hidden = !1, pe.firstChild.src = tc(Y.s);
    });
  }
  const tt = /* @__PURE__ */ new Set(), Ge = /* @__PURE__ */ new Map();
  let Ne = 0;
  const Qe = (y, E) => a.sharp && !tt.has(y.s) && Kp(y, E.w, E.h, devicePixelRatio);
  function Me(y = _e(), E = window.innerHeight) {
    if (!a.sharp || !X || je || d && ee >= Ro) return;
    const F = d ? 0 : Math.min(E, ee * Qc) * (ye ? -1 : 1), Y = [];
    for (const [ae, pe] of l) {
      const Se = En.get(pe), Ye = r[ae];
      if (!Se.edge && !Qe(Ye, Se)) continue;
      const st = Se.y + Se.h / 2 - y - E / 2, nt = Math.abs(st - F) - Se.h / 2, Ot = Math.max(Se.w, Se.h) * devicePixelRatio;
      Se.edge && nt > E * 2 ? (Ie(Se), Ve(pe)) : es(Ot) > Se.edge && nt < E && Y.push({ el: pe, item: Ye, away: nt, long: Ot });
    }
    Y.sort((ae, pe) => ae.away - pe.away);
    for (const { el: ae, item: pe, long: Se } of Y.slice(0, Ab - Ne)) Xe(ae, pe.s, Se);
  }
  async function Xe(y, E, F) {
    const Y = En.get(y), ae = new Image();
    wt(Y), Y.coming = ae;
    const pe = new Promise((Se, Ye) => Y.halt = Ye);
    Y.edge = es(F), ae.alt = "", ae.draggable = !1, ae.src = Go(E, F), Ne++;
    try {
      const Se = ae.decode().catch((Ye) => {
        if (Y.coming !== ae || gn || Y.edge === es(1 / 0)) throw Ye;
        return Y.edge = es(1 / 0), ae.src = Go(E), ae.decode();
      });
      await Promise.race([Se, pe]), Y.coming === ae && ot(Y, E, ae);
    } catch {
      Y.coming === ae && (Y.coming = null, Y.sharp || (Y.edge = 0, tt.add(E)));
    }
    Ve(y), Ne--, Me(Te.top, Te.vh);
  }
  function ot(y, E, F) {
    y.sharp?.remove(), y.sharp = F, y.coming = null, y.img.after(F), Ge.delete(E), Ge.set(E, { img: F, edge: y.edge }), Ge.size > Rb && Ge.delete(Ge.keys().next().value);
  }
  function wt(y) {
    y.coming?.removeAttribute("src"), y.coming = null, y.halt?.();
  }
  function Ie(y) {
    y.sharp?.remove(), wt(y), y.sharp = null, y.edge = 0;
  }
  function Ve(y) {
    const E = En.get(y), F = r[Number(y.dataset.index)];
    if (!F || !E.thumbed) return;
    const Y = !E.sharp && y.classList.contains("backed") && d?.clear(F.s) && Qe(F, E);
    y.classList.toggle("loaded", !Y);
  }
  let fe = null, me = 0;
  function Ee(y, E) {
    if (!d) return;
    const F = ee === 0;
    if (clearTimeout(me), F || (me = setTimeout(() => {
      !X || je || (ee = 0, Ee(_e(), window.innerHeight));
    }, Po)), fe && fe.tall === I && fe.still === F && fe.count === s.length && Math.abs(fe.top - y) < E / 4) return;
    fe = { top: y, tall: I, still: F, count: s.length };
    const ae = ye ? -1 : 1, pe = y + E / 2 + ee * Qc * ae, [Se, Ye] = ye ? [$c, eu] : [eu, $c], st = Xn(s, pe - E * (0.5 + Se), pe + E * (0.5 + Ye));
    if (!st) return d.want([]);
    const nt = [];
    for (let sn = st[0]; sn <= st[1]; sn++) {
      const pa = s[sn], ma = (pa.top + pa.height / 2 - pe) * ae;
      nt.push({ row: pa, away: ma < 0 ? -ma * 2 : ma });
    }
    nt.sort((sn, pa) => sn.away - pa.away);
    const Ot = [];
    for (const { row: sn } of nt)
      for (const { index: pa, w: ma } of pr(sn, r, U, g))
        (si(Math.max(ma, sn.height) * devicePixelRatio) || F && Ot.length < Ib) && Ot.push(r[pa].s);
    d.want(Ot);
  }
  const Fe = ({ y, s: E }) => `translateY(${y.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let at = 0;
  function vt(y = _e()) {
    if (clearTimeout(at), at = 0, g === "plain" || !X || !d) return;
    const E = window.innerHeight, F = y - E / 2, Y = Xn(s, F, F + E * 2);
    if (Y)
      for (let ae = s[Y[0]].from; ae < s[Y[1]].to; ae++) {
        const pe = En.get(l.get(ae));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const Se = l.get(ae).classList.contains("backed");
        Ze(pe, ee === 0 && !pe.kept && !Se && lt.has(ae));
      }
  }
  let At = 0, oe = 0, ee = 0, Te = { top: 0, vh: window.innerHeight };
  function De({ top: y, vh: E }) {
    ee < Ro ? (vt(y), Me(y, E)) : (d || Me(y, E), clearTimeout(at), at = setTimeout(() => {
      ee = 0, vt(), Me();
    }, Po));
  }
  function ct(y, E, F, Y, ae, pe) {
    let Se = l.get(y);
    const Ye = r[y];
    if (_t.delete(y)) {
      const st = En.get(Se);
      st.w = Y, st.h = ae, st.deck?.resize(Y, ae), Se.classList.contains("loaded") || u.push(y);
    }
    if (!Se) {
      const st = oo(g, Ye);
      Se = We(st.length > 0), Se.dataset.index = String(y);
      const nt = En.get(Se).img;
      we(Se, Ye, st, Y, ae, pe), nt.fetchPriority = pe ? "high" : "low", Se.classList.remove("loaded", "missing"), nt.src = Ms(Ye.s), nt.complete && nt.naturalWidth && (En.get(Se).thumbed = !0, Se.classList.add("loaded"));
      const Ot = d?.has(Ye.s) ?? !1;
      Se.classList.toggle("backed", Ot);
      const sn = Qe(Ye, En.get(Se)) ? Ge.get(Ye.s) : null;
      sn && !sn.img.isConnected && sn.edge >= es(Math.max(Y, ae) * devicePixelRatio) && (En.get(Se).edge = sn.edge, ot(En.get(Se), Ye.s, sn.img)), Ot || u.push(y), a.fill && a.fill(Se, Ye), yt(Se), Se.isConnected || n.appendChild(Se), l.set(y, Se);
    }
    En.get(Se).y = F, Se.style.width = Y + "px", Se.style.height = ae + "px", Se.style.transform = "translate(" + E + "px," + F + "px)";
  }
  function yt(y) {
    En.get(y).deck?.wash(y.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Le(y, E) {
    E.th && (E.url === void 0 && (E.url = a.thumbHash(E.th)), E.url && (En.get(y).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function ut() {
    ne = 0;
    const y = performance.now() + kb, E = [];
    for (const Y of u) {
      const ae = l.get(Y);
      ae && !ae.classList.contains("loaded") && E.push(Y);
    }
    E.sort((Y, ae) => Number(lt.has(ae)) - Number(lt.has(Y)));
    let F = 0;
    for (; F < E.length && performance.now() < y; ) {
      const Y = E[F++];
      Le(l.get(Y), r[Y]);
    }
    u.length = 0;
    for (const Y of E.slice(F)) u.push(Y);
    u.length && (ne = requestAnimationFrame(ut));
  }
  const gt = /* @__PURE__ */ new Map(), St = [];
  let ft = "";
  function V(y, E) {
    const F = o.length ? Xn(o, y - E, y + E * 2) : null, Y = F ? F.join() : "";
    if (Y !== ft) {
      ft = Y;
      for (const [ae, pe] of gt)
        F && ae >= F[0] && ae <= F[1] || (gt.delete(ae), pe.remove(), St.push(pe));
      for (let ae = F?.[0] ?? 0; F && ae <= F[1]; ae++) {
        if (gt.has(ae)) continue;
        const pe = o[ae], Se = St.pop() ?? a.makeHead();
        Se.dataset.head = String(ae), be(Se, pe), n.appendChild(Se), gt.set(ae, Se);
      }
    }
  }
  function be(y, E) {
    y.style.width = E.w + "px", y.style.height = E.height + "px", y.style.transform = "translate(" + E.x + "px," + E.top + "px)", a.fillHead(y, E, E.part ? [] : $e(E.at));
  }
  function Be() {
    for (const y of gt.values())
      y.remove(), St.push(y);
    gt.clear(), o.length = 0, ft = "";
  }
  function $e(y) {
    let E = y + 1;
    for (; E < r.length && !ai(r, E, S); ) E++;
    return r.slice(y, E);
  }
  let mt = 0;
  const _t = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let Tt = 0, Ce = 0;
  function ht(y, E, F) {
    cancelAnimationFrame(Tt), Tt = 0;
    const Y = F ? 1 / 0 : performance.now() + yb, ae = s[y[0]].from, pe = s[y[1]].to, Se = [];
    for (const on of l.keys()) (on < ae || on >= pe) && Se.push(on);
    const Ye = [];
    for (let on = y[0]; on <= y[1]; on++) Ye.push(on);
    const st = window.innerHeight, nt = (on) => on.top < E + st && on.top + on.height > E, Ot = (on) => nt(on) ? 0 : on.top < E === ye ? 1 : 2;
    Ye.sort((on, Bn) => Ot(s[on]) - Ot(s[Bn]) || (ye ? Bn - on : on - Bn)), lt.clear();
    for (const on of Ye) {
      if (!nt(s[on])) break;
      for (let Bn = s[on].from; Bn < s[on].to; Bn++) lt.add(Bn);
    }
    let sn = !1, pa = 0;
    const ma = !rt(E, st);
    for (const on of Ye) {
      const Bn = s[on];
      if (!(!_t.size && l.has(Bn.from) && l.has(Bn.to - 1))) {
        if (!(ma && nt(Bn)) && Y < 1 / 0 && (sn = pa++ >= wb || performance.now() > Y))
          break;
        for (let Ks = Bn.from; Ks < Bn.to && Se.length; Ks++) {
          const Gs = Se.pop();
          ge(Gs, l.get(Gs), !0);
        }
        Nt(Bn, nt(Bn));
      }
    }
    for (const on of c) on.remove();
    for (i.push(...c.splice(0)); Se.length && !(sn ||= performance.now() > Y); ) {
      const on = Se.pop();
      ge(on, l.get(on));
    }
    sn && (Tt = requestAnimationFrame(() => Rt())), u.length && !ne && (ne = requestAnimationFrame(ut));
  }
  function Nt(y, E) {
    for (const F of pr(y, r, U, g))
      ct(F.index, F.x, y.top + F.dy, F.w, y.height - F.dy, E);
  }
  function Rt(y = !1) {
    if (!X || je) return;
    const E = window.innerHeight, F = window.scrollY, Y = F - n.offsetTop, ae = performance.now();
    if (Te = { top: Y, vh: E }, F !== At) {
      ye = F > 0 && F < At;
      const nt = Math.max(1, ae - oe);
      ee += (Math.abs(F - At) / nt - ee) * (1 - Math.exp(-nt / Mb)), At = re = F, oe = ae;
    } else ae - oe >= Po && (ee = 0);
    d?.paint({
      rows: s,
      items: r,
      width: U,
      look: g,
      top: Y,
      upward: ye,
      vh: E,
      whole: T,
      between: (nt, Ot) => Xn(s, nt, Ot)
    }), Ee(Y, E), V(Y, E);
    const pe = rt(Y, E), Se = pe ? Xc : ye ? Ll : Vc, Ye = pe ? Xc : ye ? Vc : Ll, st = Xn(s, Y - E * Se, Y + E * (1 + Ye));
    if (st) {
      if (F !== mt && (mt = F, Sn = ye ? Math.max(0, s[st[0]].from - bb) : s[st[0]].from), clearTimeout(Ce), !y && ee >= Ro && pe) {
        clearTimeout(at), Ce = setTimeout(Rt, Po);
        return;
      }
      ee && Pe(st, E), ht(st, Y, y), xe(st, E), ee || Pe(st, E), De(Te);
    }
  }
  const kt = /* @__PURE__ */ new Map();
  function xe(y, E) {
    if (d || !a.readAhead || ee < Ro) return;
    const F = ye ? -1 : 1, Y = Math.min(ee * Pb, E * zb), ae = s[ye ? y[0] : y[1]];
    for (let pe = (ye ? y[0] : y[1]) + F; s[pe] && !(Math.abs(s[pe].top - ae.top) > Y); pe += F)
      for (let Se = s[pe].from; Se < s[pe].to; Se++) {
        const { s: Ye } = r[Se];
        if (kt.has(Ye)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Ms(Ye), kt.set(Ye, st);
      }
    for (const [pe, Se] of kt) {
      if (kt.size <= Ob) break;
      Se.complete || Se.removeAttribute("src"), kt.delete(pe);
    }
  }
  let Oe = -1;
  function Ue(y) {
    const E = y - y % xs;
    return r.slice(E, E + xs).flatMap((F) => oo(g, F).map(({ s: Y }) => Y));
  }
  function Pe(y, E) {
    if (d || !a.readAhead || g === "plain") return;
    const F = ye ? y[0] : y[1];
    if (F === Oe) return;
    Oe = F;
    const Y = (nt) => {
      const [Ot, sn] = Xn(s, Te.top - E * nt, Te.top + E * (1 + nt)) ?? y;
      return [Math.floor(s[Ot].from / xs), Math.ceil(s[sn].to / xs)];
    }, [ae, pe] = Y(Lb), Se = Y(Cb), Ye = Math.floor(s[F].from / xs), st = [];
    for (let nt = ae; nt < pe; nt++) {
      const Ot = (nt - Ye) * (ye ? -1 : 1);
      st.push({ k: nt, away: Ot < 0 ? -Ot * 2 : Ot, close: nt >= Se[0] && nt < Se[1] });
    }
    st.sort((nt, Ot) => nt.away - Ot.away), st.length = Math.min(st.length, Nb), m.ahead(st.map(({ k: nt, close: Ot }) => ({ list: Ue(nt * xs), close: Ot })), ee > 0);
  }
  function rt(y, E) {
    const F = d && Xn(s, y, y + E);
    if (!F) return !1;
    const Y = s[F[0]].from, ae = s[F[1]].to;
    let pe = 0;
    for (let Se = Y; Se < ae; Se++) d.has(r[Se].s) || pe++;
    return pe <= (ae - Y) * 0.1;
  }
  function it(y = _e()) {
    return U <= 0 || !X ? !1 : T - (y + window.innerHeight) < Kc;
  }
  function et() {
    return a.readAhead && X && U > 0 && !J() && r.length < mb;
  }
  function bt() {
    et() ? xt(!0) : d ? d.load() : Bt();
  }
  function Bt() {
    for (let y = 0; y < Gc; y++) tn();
  }
  let Dt = Promise.resolve();
  function xt(y = !1) {
    return B || J() || $ || (B = !0, Dt = Zn(y)), Dt;
  }
  function zt(y) {
    typeof y.stacks == "number" ? (j = y.stacks, D = typeof y.total == "number" ? y.total : null, O = y.stacked ?? null) : typeof y.total == "number" && (j = y.total);
  }
  function Ht(y, E) {
    P === null && (b = y.parts ?? null), he(y.photos), P = y.next, N = P === null, zt(y), ke(J()), d?.spoil(), Rt(), d?.load(), le({ loading: !E, count: r.length, exhausted: J(), total: j, tiles: D, stacked: O });
  }
  async function qt() {
    const y = q, E = G;
    let F = !1;
    le({ loading: !0, exhausted: !1 });
    try {
      const Y = await a.fetchPage(null);
      if (y !== q) return;
      const ae = [];
      Fo(ae, Y.photos, 0, U, Y.next === null, g, E.order, E.beside, I);
      const pe = ae.findIndex((Ye) => Ye.top > window.innerHeight - n.offsetTop), Se = Y.photos.slice(0, ae[pe < 0 ? ae.length - 1 : pe]?.to ?? 0);
      if (await xn(Se, E.pictures), y !== q) return;
      kn(E.order, E.beside), Ht(Y, !1);
    } catch (Y) {
      if (F = !0, y !== q) return;
      kn(E.order, E.beside), le({ error: String(Y) });
    } finally {
      y === q && (B = !1, le({ loading: !1, count: r.length, exhausted: J(), total: j, tiles: D, stacked: O }), !F && !J() && it() ? xt() : F || bt());
    }
  }
  function xn(y, E) {
    const F = y.filter(({ s: Y }) => !d?.has(Y)).map(({ s: Y }) => {
      const ae = new Image();
      return E.push(ae), ae.fetchPriority = "high", ae.src = Ms(Y), ae.decode().catch(() => {
      });
    });
    return d || F.push(m.ready(y.flatMap((Y) => oo(g, Y).map(({ s: ae }) => ae)))), Promise.race([Promise.all(F), new Promise((Y) => setTimeout(Y, _b))]);
  }
  function kn(y, E) {
    G = null, ka(), S = y, A = E;
    for (const [F, Y] of Array.from(l)) ge(F, Y);
    m.ahead([]), Oe = -1, r.length = 0, p.length = 0, x = 0, b = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, h = 0, T = 0, mn = ga = null, P = null, j = null, D = null, O = null, N = !1, n.style.height = "0px", d?.spoil(), re = 0, X && window.scrollTo(0, 0);
  }
  async function Zn(y) {
    const E = q;
    let F = !1;
    le({ loading: !y, count: r.length, exhausted: J(), total: j, tiles: D, stacked: O });
    try {
      do {
        const Y = await a.fetchPage(P);
        if (E !== q) return;
        Ht(Y, y);
      } while (!J() && it());
    } catch (Y) {
      F = !0, E === q && le({ error: String(Y) });
    } finally {
      E === q && (B = !1, le({ loading: !1, count: r.length, exhausted: J(), total: j, tiles: D, stacked: O }), F || bt());
    }
  }
  function Dn() {
    p.length && (ca(), x = Yn(p[0]), he(p.splice(0)), ke(J()), d?.spoil(), Rt(), le({ count: r.length, exhausted: J() }), it() ? xt() : bt());
  }
  const Vt = /* @__PURE__ */ new Set();
  let Zt = 0, Sn = 0;
  function qa(y) {
    for (let E = 0; E < r.length; E++) {
      Sn >= r.length && (Sn = 0);
      const F = y(r[Sn]);
      if (F) return F;
      Sn++;
    }
    return null;
  }
  const un = () => qa(({ s: y }) => Vt.has(y) || d?.has(y) ? null : y);
  function en(y) {
    const E = /* @__PURE__ */ new Set(), F = ({ s: pe }) => !E.has(pe) && !d.asked(pe), Y = (pe) => F(pe) ? pe.s : null, ae = (pe) => oo(g, pe).find(F)?.s;
    for (const pe of [Y, ae])
      for (let Se; E.size < y && (Se = qa(pe)); ) E.add(Se);
    return [...E];
  }
  async function tn() {
    if (!a.readAhead || a.sparing || Zt >= Gc) return;
    Zt++;
    let y = 0;
    for (let E; X && !B && y < 3 && (E = un()) !== null; ) {
      Vt.add(E);
      try {
        await (await fetch(Ms(E), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, Vt.delete(E), await new Promise((F) => setTimeout(F, 1e3));
      }
    }
    Zt--;
  }
  let ta = 0;
  function na() {
    X && (re = window.scrollY, !ta && (ta = requestAnimationFrame(() => {
      ta = 0;
      const y = _e();
      Rt(), nn && qe(), it(y) && xt();
    })));
  }
  let mn = null;
  function la() {
    const y = Xn(s, _e(), _e() + window.innerHeight), E = [];
    if (y)
      for (const F of s.slice(y[0], y[1] + 1))
        for (let Y = F.from; Y < F.to; Y++)
          E.push({ id: r[Y].id, at: Y, offset: F.top - _e() });
    return E;
  }
  function tr() {
    if (mn?.y === window.scrollY) return [mn.anchor];
    const y = la(), E = y.filter((F) => F.offset >= n.offsetTop);
    return E.length ? E : y;
  }
  function Gn(y, E = null) {
    ka(), ga = fe = null;
    const F = E ?? la(), Y = !d && !y && g === k;
    k = g;
    for (const [Ye, st] of Array.from(l))
      Y && !st.classList.contains("backed") ? _t.add(Ye) : ge(Ye, st);
    s.length = 0, Be(), u.length = 0, h = 0, T = 0, d?.spoil();
    const ae = F.find((Ye) => Ye.offset >= n.offsetTop) ?? F[0];
    let pe = mn && mn.y === window.scrollY ? mn.anchor : ae;
    if (y) {
      y();
      const Ye = new Map(r.flatMap((nt, Ot) => (nt.m ?? [nt]).map((sn) => [sn.id, Ot]))), st = F.filter((nt) => Ye.has(nt.id)).map((nt) => ({ ...nt, at: Ye.get(nt.id), by: Math.abs(Ye.get(nt.id) - nt.at) }));
      pe = st.reduce((nt, Ot) => Ot.by < nt.by ? Ot : nt, st[0]);
    }
    ke(J());
    const Se = pe && s.find((Ye) => Ye.to > pe.at);
    Se && window.scrollY > 0 ? (window.scrollTo(0, Se.top + n.offsetTop - pe.offset), mn = { anchor: pe, y: window.scrollY }) : mn = null, Rt(!0);
    for (const Ye of _t) ge(Ye, l.get(Ye));
    a.laid?.(), it() && xt();
  }
  let je = null, ga = null;
  const Dr = () => X && d !== null && rt(_e(), window.innerHeight);
  function Fr(y, E) {
    const F = y.rows.find((Y) => Y.to > E.at) ?? y.rows[y.rows.length - 1];
    return y.middle = E.at < 0 ? 0 : F.top + F.height / 2, y;
  }
  function yr(y) {
    const E = -nr(y), F = Xn(y.rows, E, E + window.innerHeight) ?? [0, 0], { from: Y } = y.rows[F[0]], { to: ae } = y.rows[F[1]];
    return (pe) => vb(ia(pe).rows, Y, ae);
  }
  function ia(y) {
    let E = je.views.get(y);
    if (E) return E;
    E = y === je.began ? { rows: s, packed: h } : { rows: [] }, E.packed ??= Fo(E.rows, r, 0, U, J(), g, S, A, y);
    const F = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: y, items: r, width: U, look: g, whole: F.top + F.height + Ln }), je.views.set(y, Fr(E, je.anchor)), E;
  }
  function jr() {
    const y = window.scrollY;
    if (!je && ga?.y === y) return ga.anchor;
    if (y <= 0) return { at: -1, y: n.offsetTop };
    const E = (n.offsetTop + window.innerHeight) / 2, [F] = Xn(s, _e() + E, _e() + E), Y = (pe) => Math.abs(pe.x + pe.w / 2 - U / 2), { index: ae } = pr(s[F], r, U, g).reduce((pe, Se) => Y(Se) < Y(pe) ? Se : pe);
    return { at: ae, y: s[F].top + s[F].height / 2 - _e() };
  }
  function xr(y) {
    const E = performance.now();
    if (!je) {
      const F = jr(), Y = n.offsetTop;
      je = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: F,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: Y,
        foot: document.documentElement.scrollHeight - Y - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Br)
      }, je.a = ia(I), clearTimeout(Ce), clearTimeout(at), cancelAnimationFrame(Tt);
    }
    je.dragged = E - je.since < Zc, je.since = E, z = y, I = Ps(y);
  }
  const nr = (y) => fb({
    middle: y.middle,
    y: je.anchor.y,
    whole: y.whole,
    head: je.head,
    foot: J() ? je.foot : 1 / 0,
    vh: window.innerHeight
  });
  function vs(y) {
    const E = je.dragged && y - je.since < Zc;
    let F = E ? z : I;
    if (je.b && !E) {
      const { a: { size: Y }, b: { size: ae } } = je;
      if (F > Math.min(Y, ae) && F < Math.max(Y, ae)) {
        const pe = yr(je.a);
        F = Yc(pe(I), pe(Y), pe(ae)) < 0.5 ? Y : ae;
      }
    }
    for (Object.assign(je, ub(je, F, Math.min(40, y - je.then), E), { then: y }); ; ) {
      if (!je.b) {
        const { size: ae, a: pe } = je;
        if (ae === pe.size) return 0;
        const Se = ae > pe.size ? Math.max(ae, F) : Math.min(ae, F), Ye = Wc(pe.size, Se, E ? yr(pe) : null);
        if (Ye === null) return 0;
        je.b = ia(Ye);
      }
      const Y = Yc(je.size, je.a.size, je.b.size);
      if (Y > 0 && Y < 1) return Y;
      Y >= 1 && (je.a = je.b), je.b = null;
    }
  }
  function Br() {
    const y = performance.now(), E = window.innerHeight, F = window.scrollY;
    if (Math.abs(F - je.y) > E) {
      je.anchor = jr();
      for (const Ot of je.views.values()) Fr(Ot, je.anchor);
      je.near = je.ahead = null;
    } else F !== je.y && (je.anchor = { ...je.anchor, y: je.anchor.y - (F - je.y) });
    je.y = F;
    const Y = vs(y), { a: ae } = je, pe = je.b ?? ae, Se = [ae, pe].map(nr), Ye = (Ot) => Ot?.a === ae && Ot.b === pe && Ot.spans.every(([sn, pa], ma) => -Se[ma] >= sn && E - Se[ma] <= pa);
    Ye(je.near) ? je.b && qr(E) : (je.near = Ye(je.ahead) ? je.ahead : Hr(ae, pe, E), je.ahead = null, ar(je.near, E), Ys());
    const { near: st } = je, nt = F - je.head;
    n.classList.add("zooming"), d.glide(st, Se.map((Ot, sn) => Ot + st.down[sn]), Y, { width: U, top: nt, vh: E }), Wa(Se, Y, nt), !je.b && je.size === I && y - je.since > Tb ? Yr() : je.frame = requestAnimationFrame(Br);
  }
  function Hr(y, E, F) {
    const Y = F * 0.4, ae = [y, E].map(nr).map((Ye) => [-Ye - Y, F - Ye + Y]), pe = hb(y, E, ae[0], ae[1]), Se = Wr(E, 1, pe);
    return y !== E && Se.push(...Wr(y, 0, pe)), { a: y, b: E, near: pe, items: r, look: g, down: ae.map(([Ye]) => Ye), spans: ae, signs: Se };
  }
  function ar(y, E) {
    const [{ down: F }, Y] = [y, E / 2 + E * 0.4], ae = [];
    for (const { index: pe, a: Se, b: Ye } of y.near)
      si(Math.max(Se.w, Se.h, Ye.w, Ye.h) * devicePixelRatio) && ae.push({ s: r[pe].s, away: Math.abs(Ye.y + Ye.h / 2 - F[1] - Y) });
    fe = null, d.want(ae.sort((pe, Se) => pe.away - Se.away).map(({ s: pe }) => pe));
  }
  function qr(y) {
    if (je.ahead) return;
    const { a: E, b: F } = je, Y = F.size > E.size ? 1 / 0 : 0;
    let ae = !1;
    const pe = yr(F), Se = Wc(F.size, Y, (Ye) => je.views.has(Ye) ? pe(Ye) : ae ? Y : (ae = !0, pe(Ye)));
    Se !== null && !ae && (je.ahead = Hr(F, ia(Se), y));
  }
  function Ys() {
    for (const { el: y } of je.signs) y.remove();
    je.signs = je.near.signs, n.append(...je.signs.map(({ el: y }) => y));
  }
  function Wr(y, E, F) {
    const Y = /* @__PURE__ */ new Map();
    for (const st of F)
      (E ? st.only >= 0 : st.only < 0) && Y.set(st.index, st);
    const ae = [];
    if (!Y.size) return ae;
    const pe = Math.max(...Y.keys()), Se = Math.min(...Y.keys()), Ye = y.rows.filter((st) => st.to > Se && st.from <= pe);
    for (const st of Ye.flatMap((nt) => Ml(nt, r, U, g))) {
      const nt = Y.get(st.at);
      if (!nt) continue;
      const Ot = a.makeHead();
      Ot.classList.add("adrift"), be(Ot, st);
      const sn = E ? nt.b : nt.a;
      st.part && (Ot.style.width = st.w + "px"), ae.push({ el: Ot, box: nt, right: st.x - sn.x, down: st.top - sn.top });
    }
    return ae;
  }
  function Wa(y, E, F) {
    for (const { el: Y, box: ae, right: pe, down: Se } of je.signs) {
      const Ye = ae.a.top + y[0], st = ae.a.x + (ae.b.x - ae.a.x) * E + pe, nt = Ye + (ae.b.top + y[1] - Ye) * E + Se + F;
      Y.style.transform = "translate(" + st.toFixed(2) + "px," + nt.toFixed(2) + "px)", ae.only && (Y.style.opacity = db(ae.only, E).toFixed(3));
    }
  }
  function ka() {
    if (je) {
      cancelAnimationFrame(je.frame);
      for (const { el: y } of je.signs) y.remove();
      je = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: y, anchor: E } = je, F = Math.round(je.head - nr(y));
    if (ka(), y.rows !== s) {
      for (const [Y, ae] of Array.from(l)) ge(Y, ae);
      Be(), u.length = 0, s.length = 0;
      for (const Y of y.rows) {
        s.push(Y);
        for (const ae of Ml(Y, r, U, g)) o.push(ae);
      }
      h = y.packed, T = y.whole, ke(J());
    }
    if (mn = null, !X) {
      re = F;
      return;
    }
    window.scrollY !== F && window.scrollTo(0, F), At = re = window.scrollY, oe = performance.now(), ee = 0, ga = { anchor: E, y: window.scrollY }, Rt(), a.laid?.(), it() && xt();
  }
  function ca() {
    je && (je.a = ia(I), Yr());
  }
  async function kr() {
    const y = ++q;
    B = !0, le({ loading: !0 });
    const E = () => {
      if (!a.readAhead) return r.length;
      const Ye = Xn(s, _e(), _e() + window.innerHeight * (1 + Ll));
      return Ye ? s[Ye[1]].to : 0;
    }, F = [], Y = /* @__PURE__ */ new Map(), ae = () => {
      if (!$ || window.scrollY <= 0) return F.length >= E();
      const Ye = tr(), st = Ye.filter((nt) => Y.has(nt.id)).map((nt) => Y.get(nt.id));
      return st.length * 2 > Ye.length && F.length >= Math.max(...st) + 2 * la().length;
    };
    let pe = null, Se = !1;
    try {
      do {
        const st = await a.fetchPage(pe);
        if (y !== q) return;
        pe === null && (b = st.parts ?? null);
        for (const nt of st.photos) {
          if ($) for (const Ot of nt.m ?? [nt]) Y.set(Ot.id, F.length);
          F.push(nt);
        }
        pe = st.next, zt(st);
      } while (pe !== null && !ae());
      const Ye = $ ? tr() : null;
      $ = !1, B = !1, P = pe, N = pe === null, Gn(() => {
        r.length = 0, p.length = 0, he(F);
      }, Ye);
    } catch (Ye) {
      Se = !0, y === q && le({ error: String(Ye) });
    } finally {
      y === q && (Se && (B = !1), le({ loading: !1, count: r.length, exhausted: J(), total: j, tiles: D, stacked: O }), Se || bt());
    }
  }
  function Ur() {
    if (!X) return;
    const y = n.clientWidth;
    y === U || y <= 0 || (U = y, Gn());
  }
  let Kr = !1, nn = null, Ca = 0, Qn = null, Ya = !1;
  function te(y, E) {
    const F = n.getBoundingClientRect();
    return { x: y - F.left, y: E - F.top };
  }
  function ze(y) {
    Qn || (Qn = document.createElement("div"), Qn.className = "marquee", n.appendChild(Qn)), Qn.hidden = !1, Qn.style.width = y.right - y.left + "px", Qn.style.height = y.bottom - y.top + "px", Qn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function qe() {
    if (!nn) return;
    const { x: y, y: E } = te(nn.cx, nn.cy);
    if (!nn.live) {
      if (Math.abs(y - nn.ax) < Jc && Math.abs(E - nn.ay) < Jc) return;
      nn.live = !0, a.sweepStart(nn.index === null ? null : r[nn.index], nn.index);
    }
    const F = {
      left: Math.min(nn.ax, y),
      right: Math.max(nn.ax, y),
      top: Math.min(nn.ay, E),
      bottom: Math.max(nn.ay, E)
    };
    ze(F), a.sweepMove(El(s, r, U, F, g).map((Y) => r[Y]));
  }
  function Mt(y) {
    if (ca(), Ya = !1, !Kr || y.button !== 0 || y.shiftKey) return;
    const { x: E, y: F } = te(y.clientX, y.clientY), ae = El(s, r, U, { left: E, top: F, right: E, bottom: F }, g);
    nn = {
      ax: E,
      ay: F,
      cx: y.clientX,
      cy: y.clientY,
      index: ae.length ? ae[0] : null,
      live: !1
    }, window.addEventListener("pointermove", It), window.addEventListener("pointerup", Kt), window.addEventListener("pointercancel", Kt);
  }
  function It(y) {
    nn && (nn.cx = y.clientX, nn.cy = y.clientY, !Ca && (Ca = requestAnimationFrame(() => {
      Ca = 0, qe();
    })));
  }
  function Kt(y) {
    if (!nn) return;
    window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Kt), window.removeEventListener("pointercancel", Kt), cancelAnimationFrame(Ca), Ca = 0, nn.cx = y.clientX, nn.cy = y.clientY, qe();
    const E = nn.live;
    nn = null, Qn && (Qn.hidden = !0), E && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Mt);
  function dn(y) {
    const E = y.target.closest(".tile");
    if (E || !d) return E;
    const { x: F, y: Y } = te(y.clientX, y.clientY), [ae] = El(s, r, U, { left: F, top: Y, right: F, bottom: Y }, g);
    return ae === void 0 ? null : (Rt(!0), l.get(ae) ?? null);
  }
  function Fn(y) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const E = y.target.closest(".day");
    if (E) {
      a.head(o[Number(E.dataset.head)], y);
      return;
    }
    const F = dn(y);
    if (!F || !n.contains(F)) return;
    const Y = Number(F.dataset.index), ae = r[Y];
    ae && a.activate && a.activate(ae, y, F, Y);
  }
  n.addEventListener("click", Fn);
  let rr = null;
  const Gr = matchMedia("(prefers-reduced-motion: reduce)");
  function ua(y) {
    const E = En.get(y.target.closest(".tile"));
    for (const Y of E?.cards ?? []) Y.classList.remove("prompt");
    const F = y.type === "pointerover" && y.pointerType === "mouse" && !Gr.matches ? E?.deck : null;
    F !== rr && (rr?.open(!1), F?.open(!0), rr = F);
  }
  n.addEventListener("pointerover", ua), n.addEventListener("pointerleave", ua);
  const hn = new MutationObserver(m.redraw);
  hn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function yn(y) {
    const E = a.menu && dn(y);
    if (!E) return;
    const F = Number(E.dataset.index);
    r[F] && a.menu(r[F], y, E, F);
  }
  n.addEventListener("contextmenu", yn), window.addEventListener("scroll", na, { passive: !0 });
  let jn = 0;
  const sr = new ResizeObserver(() => {
    clearTimeout(jn), jn = setTimeout(Ur, 100);
  });
  sr.observe(n);
  const Xr = new IntersectionObserver(
    (y) => {
      X && y.some((E) => E.isIntersecting) && xt();
    },
    { rootMargin: "0px 0px " + Kc + "px 0px" }
  );
  Xr.observe(t);
  let Us = 3, Sr = 0;
  function Sa() {
    !a.readAhead || a.sparing || Us-- <= 0 || (fe = null, d = $_(n, {
      next: (y) => X ? en(y) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Rt();
      },
      idle: Bt,
      lost: () => {
        d = null, ka(), Gn(), bt(), Sr = setTimeout(() => {
          Sa(), bt();
        }, xb);
      }
    }));
  }
  return U = n.clientWidth, xt(), Sa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, E = !1) {
      q++, $ = !1;
      for (const F of G?.pictures ?? []) F.complete || F.removeAttribute("src");
      if (a.readAhead && r.length) {
        G = { order: y, beside: E, pictures: [] }, B = !0, Dt = qt();
        return;
      }
      B = !1, kn(y, E), Rt(), xt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const E = typeof y == "number" ? y : null;
      E !== j && (j = E, ie(), le({ total: j }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, E] of gt) a.fillHead(E, o[y], $e(o[y].at));
      if (a.fill)
        for (const [y, E] of l)
          a.fill(E, r[y]), yt(E);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, E = z, F = S, Y = A) {
      G && (Object.assign(G, { order: F, beside: Y }), [F, Y] = [S, A]);
      const ae = y === g && F === S && Y === A;
      if (!(ae && E === z)) {
        if (ae && (je || Dr())) {
          xr(E);
          return;
        }
        g = y, z = E, I = Ps(E), S = F, A = Y, U = n.clientWidth, Gn(), bt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== X && (X = y, ca(), clearTimeout(at), y && (window.scrollTo(0, re), Ur(), Rt(!0), H ? this.refresh() : it() ? xt() : bt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return H = !X, H ? Promise.resolve() : (G ? this.reset(G.order, G.beside) : Dt = kr(), Dt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return $ = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: r[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const E = (Y) => Y.id === y || Y.m?.some((ae) => ae.id === y);
      let F = 0;
      for (; ; ) {
        for (; F < r.length; F++) if (E(r[F])) return F;
        if (p.length) {
          Dn();
          continue;
        }
        if (N) return -1;
        const Y = r.length;
        if (await xt(), r.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      je && (ca(), Rt(!0));
      const E = l.get(y);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), Eb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (ca(); y >= h && !J(); ) {
        const ae = h;
        if (await xt(), h === ae) break;
      }
      const E = s.find((ae) => ae.to > y);
      if (!E) return null;
      const F = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + E.top - F)), Rt(!0);
      const Y = l.get(y);
      return Y ? { item: r[y], tile: Y } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ca,
    unfold: Dn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Kr = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const E = q, F = Ir(r, y, S);
      let Y = y;
      for (; !ai(r, Y, S); ) Y--;
      for (; ; ) {
        const ae = $e(Y), pe = r.length;
        if (J() || Y + ae.length < pe - Li) return { from: Y, day: F, items: ae };
        if (await xt(), E !== q || r.length === pe) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, E) {
      return r.slice(Math.min(y, E), Math.max(y, E) + 1);
    },
    destroy() {
      q++, X = !1, n.removeEventListener("click", Fn), n.removeEventListener("pointerover", ua), n.removeEventListener("pointerleave", ua), hn.disconnect(), m.destroy(), n.removeEventListener("contextmenu", yn), clearTimeout(at), n.removeEventListener("pointerdown", Mt), window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Kt), window.removeEventListener("pointercancel", Kt), window.removeEventListener("scroll", na), sr.disconnect(), Xr.disconnect(), clearTimeout(jn), clearTimeout(Ce), clearTimeout(Sr), cancelAnimationFrame(Tt), cancelAnimationFrame(ne), ka(), d?.destroy(), cancelAnimationFrame(Ca), Qn?.remove();
    }
  };
}
var Bb = /* @__PURE__ */ M("<small> </small>"), Hb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), qb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function tu(n, t) {
  Ft(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, Ws), c = se(t, "active", 3, !0), u = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), m = se(t, "excludedDirs", 19, () => []), h = se(t, "selecting", 3, !1), p = se(t, "selectedKeys", 19, () => []), x = se(t, "onActivate", 3, () => {
  }), b = se(t, "onMenu", 3, null), g = se(t, "onDay", 3, () => {
  }), k = se(t, "onOverride", 3, async () => null), S = se(t, "onExcludeFolder", 3, () => {
  }), A = se(t, "onState", 3, () => {
  }), z = se(t, "onSweepStart", 3, () => {
  }), I = se(t, "onSweepMove", 3, () => {
  }), T = se(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ Q(null), j = /* @__PURE__ */ Q(null), D = /* @__PURE__ */ Q(null), O = null, N = "", B = "";
  const U = /* @__PURE__ */ W(() => new Set(p())), q = { null: "exclude", exclude: "include", include: "clear" };
  function ne(V) {
    const be = V.toLowerCase().startsWith(Fs.toLowerCase()) ? V.slice(Fs.length + 1) : V;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function le(V) {
    const be = document.createElement("div");
    be.className = "tile-path", V.appendChild(be);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", V.appendChild(Be);
    const $e = document.createElement("button");
    $e.className = "dirchip", $e.type = "button", $e.textContent = "Exclude folder", V.appendChild($e);
  }
  function X(V, be) {
    const Be = V.querySelector(".tile-path");
    Be && (Be.textContent = be.p ? ne(be.p) : "");
    const $e = V.querySelector(".dirchip");
    if ($e) {
      const _t = wd(be.p ?? ""), lt = _t !== "" && zi(m(), _t);
      $e.hidden = _t === "", $e.disabled = lt, $e.dataset.state = lt ? "exclude" : "none", $e.title = lt ? `Already excluded: ${_t}` : `Exclude everything in ${_t}, subfolders too`;
    }
    const mt = V.querySelector(".chip");
    mt && (mt.dataset.state = be.o || "none", mt.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", mt.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const re = /* @__PURE__ */ W(() => d() === "off" ? null : u()), ye = /* @__PURE__ */ W(() => d() === "beside"), H = M_();
  let G = !0, $ = !1;
  function J() {
    if (G && e(P).clientWidth > 0) {
      const V = Ps(i());
      H.update(O.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), $, e(re), e(ye), V), G = !1;
    }
    return H;
  }
  const he = (V) => c() ? J().dayAt(V) : void 0;
  let ke = /* @__PURE__ */ Q(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    G = !0, e(re) && requestIdleCallback(() => {
      e(P) && e(re) && _(ke, J() && $ ? H.months() : []);
    });
  }
  let ie = null;
  function _e(V) {
    const be = V.target.closest(".tile");
    if (!be || V.ctrlKey || V.altKey || V.metaKey) return;
    const Be = Number(be.dataset.index);
    if (V.key === "Tab" && V.shiftKey) {
      e(D).tabIndex = -1, setTimeout(() => e(D).tabIndex = 0);
      return;
    }
    if (V.key === "Enter" || V.key === " " && h()) {
      V.preventDefault(), V.repeat || x()(O.at(Be).item, be, Be, V.shiftKey);
      return;
    }
    const $e = J().step(Be, V.key, window.innerHeight - e(P).offsetTop, ie);
    $e && (V.preventDefault(), ie = $e.goal, $e.at !== Be && We($e.at));
  }
  async function We(V) {
    ge(V), O.at(V).tile || await O.walkTo(V), O.focus(V);
  }
  function ge(V) {
    const { top: be, height: Be, lead: $e } = H.rowOf(V), mt = be - $e, _t = Be + $e, lt = h() ? 78 : 14, Tt = mt + _t + e(P).offsetTop + lt - window.innerHeight;
    window.scrollY > mt ? window.scrollTo(0, mt) : window.scrollY < Tt && window.scrollTo(0, Tt);
  }
  function Ae() {
    O.finishZoom();
    const V = J().firstBelow(window.scrollY);
    V >= 0 && We(V);
  }
  function ce(V) {
    const be = V.target.closest(".tile"), Be = be && O.at(Number(be.dataset.index)).item;
    if (!Be) return;
    const $e = Be.d ? gr(Be.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Be.n > 1 ? `${$e}, stack of ${Be.n}` : $e);
  }
  function we() {
    e(D).tabIndex = 0, e(D).addEventListener("focus", Ae), e(P).addEventListener("keydown", _e), e(P).addEventListener("pointerdown", () => ie = null), e(P).addEventListener("focusin", ce);
  }
  function Ze(V) {
    const be = document.createElement("span");
    be.className = "tick", V.appendChild(be);
  }
  function tt(V, be) {
    V.dataset.selected = e(U).has($o(be)) ? "on" : "off";
  }
  function Ge() {
    const V = document.createElement("div");
    V.className = "day", V.setAttribute("role", "heading"), V.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, V.append(be, Be), V;
  }
  function Ne(V, be, Be, $e) {
    const mt = ov(be, Be);
    V.replaceChildren(...["date", "weekday", "month", "year"].map((_t) => {
      const lt = document.createElement("span");
      return lt.className = _t, lt.textContent = mt[_t], lt;
    })), V.classList.toggle("first", Be), V.classList.toggle("leads", $e);
  }
  let Qe = /* @__PURE__ */ Q(
    null
    // the next part that is folded away
  ), Me = /* @__PURE__ */ Q(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Xe(V, be) {
    const Be = e(Me).find((_t) => _t.t === be), $e = document.createElement("strong");
    $e.textContent = Be?.title ?? "";
    const mt = document.createElement("span");
    mt.textContent = Be?.about ?? "", V.replaceChildren($e, ` ${Be?.photos.toLocaleString() ?? ""}`, mt), V.title = "";
  }
  function ot(V, { day: be, month: Be, w: $e, beside: mt, leads: _t, part: lt = 0 }, Tt) {
    V.classList.toggle("beside", mt === !0), V.classList.toggle("part", lt > 0);
    const [Ce, ht] = V.children;
    if (Ce.disabled = lt > 0, lt) return Xe(Ce, lt);
    mt ? Ne(Ce, be, Be, _t) : Ce.replaceChildren(...lv(be, Be, $e).flatMap(([xe, Oe], Ue) => {
      const Pe = document.createElement("strong");
      return Pe.textContent = xe, [Ue ? " · " : "", Pe, Oe && " " + Oe];
    }));
    const Nt = be ? gr(be) : "No date";
    Ce.title = h() || !be ? "" : `See only ${Nt}`;
    const Rt = h() ? Tt.filter((xe) => e(U).has($o(xe))).length : 0, kt = Rt ? Rt === Tt.length ? "all" : "some" : "none";
    ht.dataset.state = kt, ht.title = kt === "all" ? "Deselect the whole day" : "Select the whole day", ht.setAttribute("aria-label", `Select the whole day, ${Nt}`), ht.setAttribute("aria-pressed", kt === "some" ? "mixed" : String(kt === "all"));
  }
  wn(() => (O = jb(e(P), e(j), {
    fetchPage: (V) => t.fetchPage(V),
    thumbHash: Ai,
    average: Qv,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Ze,
    fill: o() ? X : tt,
    look: bn(() => l()),
    tall: bn(() => i()),
    order: bn(() => e(re)),
    beside: bn(() => e(ye)),
    folded: (V, be) => {
      _(Qe, V, !0), _(Me, be ?? []);
    },
    makeHead: Ge,
    fillHead: ot,
    head: ({ day: V, at: be, part: Be }, $e) => {
      !Be && $e.target.closest(".day-all, .day-name") && g()(V, be);
    },
    laid: de,
    menu: b() ? (V, be, Be, $e) => {
      be.preventDefault(), b()(V, Be, $e, be.clientX, be.clientY);
    } : null,
    onState: (V) => {
      $ = V.exhausted ?? $, de(), A()(V);
    },
    sweepStart: (V, be) => z()(V, be),
    sweepMove: (V) => I()(V),
    sweepEnd: () => T()(),
    activate: async (V, be, Be, $e) => {
      if (be.target.closest(".dirchip")) {
        S()(V);
        return;
      }
      if (!be.target.closest(".chip")) {
        x()(V, Be, $e, be.shiftKey);
        return;
      }
      const mt = q[V.o ?? "null"];
      V.o = await k()(V, mt), X(Be, V);
    }
  }), N = a(), B = r(), O.setSweeping(h()), O.setActive(c()), o() || we(), () => O?.destroy())), Pt(() => {
    O?.setSweeping(h());
  }), Pt(() => {
    const V = a(), be = r(), Be = s(), $e = c(), mt = l(), _t = i(), lt = e(re), Tt = e(ye);
    O && (O.setActive($e), $e && (G = !0, V !== N ? (N = V, _(ke, []), O.setLook(mt, _t), O.reset(lt, Tt)) : (O.setLook(mt, _t, lt, Tt), be !== B && O.regroup()), B = be, Be !== null && O.setTotal(Be)));
  });
  function wt() {
    O?.finishZoom();
  }
  function Ie(V) {
    return O?.walkTo(V);
  }
  function Ve() {
    return O?.refresh();
  }
  function fe(V) {
    return O?.at(V);
  }
  function me(V) {
    O?.focus(V);
  }
  async function Ee(V) {
    return await O?.indexOf(V) ?? -1;
  }
  function Fe(V) {
    O?.flash(V);
  }
  function at(V, be) {
    return O?.itemsBetween(V, be) ?? [];
  }
  async function vt(V) {
    return await O?.dayAround(V) ?? { from: V, day: null, items: [] };
  }
  let At = "";
  Pt(() => {
    const V = m().join(`
`);
    !O || V === At || (At = V, O.refill());
  });
  let oe = null, ee = !1;
  Pt(() => {
    const V = p(), be = h();
    !O || V === oe && be === ee || (oe = V, ee = be, O.refill());
  });
  var Te = {
    finishZoom: wt,
    walkTo: Ie,
    refresh: Ve,
    tileAt: fe,
    focusTile: me,
    indexOf: Ee,
    flash: Fe,
    itemsBetween: at,
    dayAround: vt
  }, De = qb();
  Ct("resize", pn, () => G = !0);
  var ct = Je(De);
  {
    var yt = (V) => {
      {
        let be = /* @__PURE__ */ W(() => !c());
        z_(V, {
          dayAt: he,
          get months() {
            return e(ke);
          },
          get hidden() {
            return e(be);
          }
        });
      }
    };
    K(ct, (V) => {
      e(re) && V(yt);
    });
  }
  var He = v(ct, 2);
  Kn(He, (V) => _(D, V), () => e(D));
  var Le = v(He, 2);
  let ut;
  var gt = f(Le);
  Kn(gt, (V) => _(j, V), () => e(j)), Kn(Le, (V) => _(P, V), () => e(P));
  var St = v(Le, 2);
  {
    var ft = (V) => {
      const be = /* @__PURE__ */ W(() => e(Me).find((kt) => kt.t === e(Qe))), Be = /* @__PURE__ */ W(() => e(Me).filter((kt) => kt.t > e(Qe)));
      var $e = Hb(), mt = f($e), _t = f(mt), lt = v(_t), Tt = f(lt), Ce = v(mt, 2), ht = f(Ce), Nt = v(Ce, 2);
      {
        var Rt = (kt) => {
          var xe = Bb(), Oe = f(xe);
          L((Ue) => C(Oe, `Then ${Ue ?? ""}`), [
            () => e(Be).map((Ue) => `${Ue.photos.toLocaleString()} ${Ue.title.toLowerCase()}`).join(", ")
          ]), w(kt, xe);
        };
        K(Nt, (kt) => {
          e(Be).length && kt(Rt);
        });
      }
      L(
        (kt, xe) => {
          C(_t, `Show ${kt ?? ""} more: `), C(Tt, xe), C(ht, e(be)?.about);
        },
        [
          () => e(be)?.photos.toLocaleString(),
          () => e(be)?.title.toLowerCase()
        ]
      ), Z("click", mt, () => O.unfold()), w(V, $e);
    };
    K(St, (V) => {
      e(Qe) !== null && c() && V(ft);
    });
  }
  return L(() => {
    ve(He, "hidden", !c()), ut = Ke(Le, 1, "canvas", null, ut, { selecting: h() }), ve(Le, "hidden", !c());
  }), w(n, De), jt(Te);
}
Wt(["click"]);
const Wd = "photos.stack", nu = { on: !0, level: null };
function Wb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...nu };
  }
  return t === null || typeof t != "object" ? { ...nu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Yb() {
  return Wb(localStorage.getItem(Wd));
}
function au({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Wd, JSON.stringify(a)), a;
}
function Ub(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Cl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Kb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Gb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Xb = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Vb = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Jb = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Zb = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Qb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), $b = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), ew = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function tw(n, t) {
  Ft(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => t.screen.rule !== !1);
  function c(x) {
    const b = t.screen.id === 0 && r().find((g) => g.predicate === x.key)?.term;
    return b ? Jo(b) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ W(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : yd(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var m = ha(), h = Je(m);
  {
    var p = (x) => {
      var b = ew(), g = f(b), k = f(g), S = f(k);
      {
        var A = (D) => {
          var O = Kb();
          w(D, O);
        };
        K(S, (D) => {
          e(i) && D(A);
        });
      }
      var z = v(S), I = f(z), T = v(z, 3);
      {
        var P = (D) => {
          var O = Gb(), N = f(O);
          L(() => C(N, t.screen.heading[1])), w(D, O);
        };
        K(T, (D) => {
          t.screen.heading[1] && D(P);
        });
      }
      var j = v(g);
      Et(j, 21, a, Da, (D, O, N) => {
        const B = /* @__PURE__ */ W(() => e(u).get(e(O).key));
        var U = $b();
        let q;
        var ne = f(U);
        {
          var le = (ge) => {
            const Ae = /* @__PURE__ */ W(() => l().has(e(O).key));
            var ce = Vb(), we = f(ce);
            let Ze;
            var tt = f(we);
            {
              var Ge = (Ne) => {
                var Qe = Xb();
                w(Ne, Qe);
              };
              K(tt, (Ne) => {
                e(Ae) && Ne(Ge);
              });
            }
            L(
              (Ne) => {
                Ze = Ke(we, 1, "check svelte-1v3p82v", null, Ze, { on: e(Ae) }), ve(we, "aria-checked", e(Ae)), ve(we, "aria-label", `Tick ${Ne ?? ""}`);
              },
              [() => c(e(O))]
            ), Z("click", we, (Ne) => {
              Ne.stopPropagation(), t.oncheck(e(O), N, Ne.shiftKey);
            }), w(ge, ce);
          };
          K(ne, (ge) => {
            e(i) && ge(le);
          });
        }
        var X = v(ne), re = f(X), ye = f(re);
        {
          var H = (ge) => {
            var Ae = Jb(), ce = f(Ae);
            L(() => {
              ve(Ae, "aria-label", d[e(B)]), ve(ce, "d", e(B) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), w(ge, Ae);
          };
          K(ye, (ge) => {
            e(B) && ge(H);
          });
        }
        var G = v(re, 2);
        {
          var $ = (ge) => {
            var Ae = Zb(), ce = f(Ae);
            L(
              (we) => {
                ve(Ae, "aria-pressed", o() === e(O).key), C(ce, we);
              },
              [() => c(e(O))]
            ), w(ge, Ae);
          }, J = (ge) => {
            var Ae = fn();
            L((ce) => C(Ae, ce), [() => c(e(O))]), w(ge, Ae);
          };
          K(G, (ge) => {
            t.screen.sheet !== !1 ? ge($) : ge(J, -1);
          });
        }
        var he = v(X), ke = f(he), de = v(he), ie = f(de), _e = v(de);
        {
          var We = (ge) => {
            var Ae = Qb(), ce = f(Ae);
            L(() => C(ce, e(O).detail ?? "")), w(ge, Ae);
          };
          K(_e, (ge) => {
            t.screen.heading[1] && ge(We);
          });
        }
        L(
          (ge, Ae) => {
            q = Ke(U, 1, "svelte-1v3p82v", null, q, {
              picked: o() === e(O).key,
              clickable: t.screen.sheet !== !1
            }), Ke(re, 1, `mark ${e(B) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(re, "title", d[e(B)] ?? ""), C(ke, ge), C(ie, Ae);
          },
          [() => pt(e(O).paths), () => ea(e(O).bytes)]
        ), Z("click", U, () => t.onpick(e(O))), w(D, U);
      }), L(() => C(I, t.screen.heading[0] ?? "")), w(x, b);
    };
    K(h, (x) => {
      a().length && x(p);
    });
  }
  w(n, m), jt();
}
Wt(["click"]);
var nw = /* @__PURE__ */ Jn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), aw = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), rw = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), sw = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ru(n, t) {
  Ft(t, !0);
  let a = se(t, "error", 3, !1), r = se(t, "action", 3, null), s = se(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  wn(() => (c(), i));
  var u = sw();
  let d;
  var m = f(u);
  {
    var h = (A) => {
      var z = nw();
      w(A, z);
    };
    K(m, (A) => {
      a() && A(h);
    });
  }
  var p = v(m, 2), x = f(p), b = v(p, 2);
  {
    var g = (A) => {
      var z = aw(), I = f(z);
      L(() => C(I, r().label)), Z("click", z, () => {
        r().run(), s()();
      }), w(A, z);
    };
    K(b, (A) => {
      r() && A(g);
    });
  }
  var k = v(b, 2);
  {
    var S = (A) => {
      var z = rw();
      Z("click", z, () => s()()), w(A, z);
    };
    K(k, (A) => {
      a() && A(S);
    });
  }
  Rn(u, (A) => Pn?.(A)), L(() => {
    d = Ke(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), C(x, t.text);
  }), Ct("pointerenter", u, i), Ct("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), xa(1, u, () => Ds, () => ({ duration: 180 })), xa(2, u, () => Ds, () => ({ duration: 120 })), w(n, u), jt();
}
Wt(["focusin", "focusout", "click"]);
var ow = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), lw = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), iw = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), cw = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), uw = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), dw = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), fw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), hw = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), vw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), gw = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), pw = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function mw(n, t) {
  Ft(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set()));
  async function d(k) {
    _(c, new Set(e(c)).add(k), !0);
    const S = await t.onload(k), A = new Map(e(l)), z = new Set(e(u));
    S ? (A.set(k, S), z.delete(k)) : z.add(k), _(l, A, !0), _(u, z, !0), _(c, new Set([...e(c)].filter((I) => I !== k)), !0);
  }
  function m(k) {
    if (e(i).has(k)) {
      _(i, new Set([...e(i)].filter((S) => S !== k)), !0);
      return;
    }
    _(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let h = -1;
  Pt(() => {
    const k = a();
    if (k !== h) {
      h = k, e(i).has(t.root) || _(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const p = /* @__PURE__ */ W(() => {
    const k = [], S = (T, P, j, D, O, N) => {
      const B = e(l).get(T), U = e(i).has(T);
      if (k.push({
        key: T,
        name: P,
        depth: j,
        paths: D,
        bytes: O,
        deeper: N,
        expanded: U,
        here: B?.here ?? null,
        truncated: !!B?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: zi(r(), T)
      }), !(!U || !B))
        for (const q of B.children)
          S(q.path, q.name, j + 1, q.paths, q.bytes, q.deeper);
    }, A = e(l).get(t.root), z = A ? A.children.reduce((T, P) => T + P.paths, 0) + A.here.paths : 0, I = A ? A.children.reduce((T, P) => T + P.bytes, 0) + A.here.bytes : 0;
    return S(t.root, t.root, 0, z, I, !0), k;
  }), x = 8;
  var b = pw(), g = v(f(b), 2);
  Et(g, 17, () => e(p), (k) => k.key, (k, S) => {
    var A = gw(), z = Je(A);
    let I;
    var T = f(z);
    let P;
    var j = v(T, 2);
    {
      var D = (de) => {
        var ie = lw(), _e = f(ie);
        {
          var We = (Ae) => {
            var ce = fn("…");
            w(Ae, ce);
          }, ge = (Ae) => {
            var ce = ow(), we = f(ce);
            L(() => ve(we, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), w(Ae, ce);
          };
          K(_e, (Ae) => {
            e(S).loading ? Ae(We) : Ae(ge, -1);
          });
        }
        L(() => {
          ve(ie, "aria-expanded", e(S).expanded), ve(ie, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ve(ie, "title", e(S).expanded ? "Close" : "Open");
        }), Z("click", ie, () => m(e(S).key)), w(de, ie);
      }, O = (de) => {
        var ie = iw();
        w(de, ie);
      };
      K(j, (de) => {
        e(S).deeper ? de(D) : de(O, -1);
      });
    }
    var N = v(j, 2);
    {
      var B = (de) => {
        var ie = cw(), _e = f(ie);
        L(() => C(_e, e(S).key)), w(de, ie);
      }, U = (de) => {
        var ie = uw(), _e = f(ie);
        L(() => {
          ve(ie, "title", `Show the kept files in ${e(S).key ?? ""}`), C(_e, e(S).name);
        }), Z("click", ie, () => t.onpick(e(S))), w(de, ie);
      };
      K(N, (de) => {
        e(S).depth === 0 ? de(B) : de(U, -1);
      });
    }
    var q = v(N, 2), ne = f(q), le = v(q, 2), X = f(le), re = v(le, 2), ye = f(re);
    {
      var H = (de) => {
        var ie = dw();
        L(() => {
          ie.disabled = o() || e(S).excluded, ve(ie, "aria-label", `Exclude ${e(S).name ?? ""}`), ve(ie, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), Z("click", ie, () => t.onexclude(e(S))), w(de, ie);
      };
      K(ye, (de) => {
        e(S).depth > 0 && de(H);
      });
    }
    var G = v(z, 2);
    {
      var $ = (de) => {
        var ie = fw();
        let _e;
        L((We) => _e = Xt(ie, "", _e, We), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), w(de, ie);
      }, J = (de) => {
        var ie = hw();
        let _e;
        var We = f(ie);
        L(
          (ge, Ae, ce) => {
            _e = Xt(ie, "", _e, ge), C(We, `${Ae ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
            }),
            () => pt(e(S).here.paths),
            () => ea(e(S).here.bytes)
          ]
        ), w(de, ie);
      };
      K(G, (de) => {
        e(S).expanded && e(S).failed ? de($) : e(S).expanded && e(S).here && e(S).here.paths > 0 && de(J, 1);
      });
    }
    var he = v(G, 2);
    {
      var ke = (de) => {
        var ie = vw();
        let _e;
        L((We) => _e = Xt(ie, "", _e, We), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), w(de, ie);
      };
      K(he, (de) => {
        e(S).truncated && de(ke);
      });
    }
    L(
      (de, ie, _e) => {
        I = Ke(z, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), P = Xt(T, "", P, de), C(ne, ie), C(X, _e);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, x) * 11}px` }),
        () => pt(e(S).paths),
        () => ea(e(S).bytes)
      ]
    ), w(k, A);
  }), w(n, b), jt();
}
Wt(["click"]);
var _w = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), bw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), ww = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), yw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), xw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), kw = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Sw = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Mw = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Ew(n, t) {
  Ft(t, !0);
  const a = "photos.glass", r = [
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
        ["headerSide", "Sides", 0, (B) => Math.floor(B / 2), 1],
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
  let i = /* @__PURE__ */ Q(Gt(vv())), c = /* @__PURE__ */ Q(!0), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(Gt(Ri())), m = /* @__PURE__ */ Q(Gt(window.innerWidth));
  const h = (B) => e(d) === "light" ? B.light : B.dark, p = (B) => B in ts ? ts : hr, x = (B) => `rgba(${B.r}, ${B.g}, ${B.b}, ${B.a})`, b = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  wn(() => {
    const B = localStorage.getItem(a);
    if (B)
      try {
        _(i, wl(JSON.parse(B)), !0);
        return;
      } catch {
      }
    Mi();
  });
  function g(B) {
    _(i, wl({ ...e(i), ...B }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function k(B) {
    _(i, wl(B), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function S(B) {
    g({ [B]: p(B)[B] });
  }
  function A() {
    _(d, Pi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), _(u, !0);
  }
  var I = Mw();
  let T;
  var P = f(I), j = v(f(P), 4), D = f(j), O = v(P, 2);
  {
    var N = (B) => {
      var U = Sw();
      {
        const Ze = (Ge, Ne = $t, Qe = $t, Me = $t) => {
          var Xe = _w();
          let ot;
          L(() => {
            ot = Ke(Xe, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Qe() }), ve(Xe, "aria-label", `Reset ${Ne() ?? ""}`);
          }), Z("click", Xe, function(...wt) {
            Me()?.apply(this, wt);
          }), w(Ge, Xe);
        };
        var q = v(f(U), 2);
        Et(q, 17, () => r, Da, (Ge, Ne) => {
          var Qe = ww(), Me = f(Qe), Xe = f(Me), ot = v(Me, 2), wt = f(ot), Ie = v(ot, 2);
          Et(Ie, 17, () => e(Ne).rows, Da, (Ve, fe) => {
            var me = /* @__PURE__ */ W(() => ls(e(fe), 5));
            let Ee = () => e(me)[0], Fe = () => e(me)[1], at = () => e(me)[2], vt = () => e(me)[3], At = () => e(me)[4];
            const oe = /* @__PURE__ */ W(() => e(i)[Ee()] !== p(Ee())[Ee()]), ee = /* @__PURE__ */ W(() => typeof vt() == "function" ? vt()(e(m)) : vt());
            var Te = bw();
            let De;
            var ct = f(Te), yt = f(ct), He = v(ct, 2), Le = v(He, 2), ut = v(Le, 2);
            Ze(ut, Fe, () => e(oe), () => () => S(Ee())), L(() => {
              De = Ke(Te, 1, "row svelte-1hh0fwb", null, De, { moved: e(oe) }), C(yt, Fe()), ve(He, "min", at()), ve(He, "max", e(ee)), ve(He, "step", At()), ve(He, "aria-label", Fe()), fr(He, e(i)[Ee()]), ve(Le, "min", at()), ve(Le, "max", e(ee)), ve(Le, "step", At()), ve(Le, "aria-label", `${Fe() ?? ""} value`), fr(Le, e(i)[Ee()]);
            }), Z("input", He, (gt) => g({ [Ee()]: Number(gt.currentTarget.value) })), Z("input", Le, (gt) => g({ [Ee()]: Number(gt.currentTarget.value) })), w(Ve, Te);
          }), L(() => {
            C(Xe, e(Ne).title), C(wt, e(Ne).note);
          }), w(Ge, Qe);
        });
        var ne = v(q, 2), le = f(ne), X = v(ne, 2), re = f(X), ye = v(X, 2);
        Et(ye, 17, () => hv, Da, (Ge, Ne) => {
          const Qe = /* @__PURE__ */ W(() => h(e(Ne))), Me = /* @__PURE__ */ W(() => e(i)[e(Qe)]), Xe = /* @__PURE__ */ W(() => e(Ne).base[e(Qe)]);
          var ot = xw(), wt = f(ot), Ie = f(wt), Ve = v(Ie), fe = f(Ve), me = v(wt, 2), Ee = f(me), Fe = v(me, 2);
          Et(Fe, 17, () => o, Da, (oe, ee) => {
            var Te = /* @__PURE__ */ W(() => ls(e(ee), 3));
            let De = () => e(Te)[0], ct = () => e(Te)[1], yt = () => e(Te)[2];
            const He = /* @__PURE__ */ W(() => e(Me)[De()] !== e(Xe)[De()]);
            var Le = yw();
            let ut;
            var gt = f(Le), St = f(gt), ft = v(gt, 2), V = v(ft, 2), be = v(V, 2);
            Ze(be, ct, () => e(He), () => () => g({
              [e(Qe)]: { ...e(Me), [De()]: e(Xe)[De()] }
            })), L(() => {
              ut = Ke(Le, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), C(St, ct()), ve(ft, "max", yt()), ve(ft, "step", yt() === 1 ? 0.01 : 1), ve(ft, "aria-label", `${e(d) ?? ""} ${s[e(Ne).dark].title ?? ""} ${ct() ?? ""}`), fr(ft, e(Me)[De()]), ve(V, "max", yt()), ve(V, "step", yt() === 1 ? 0.01 : 1), ve(V, "aria-label", `${e(d) ?? ""} ${s[e(Ne).dark].title ?? ""} ${ct() ?? ""} value`), fr(V, e(Me)[De()]);
            }), Z("input", ft, (Be) => g({
              [e(Qe)]: {
                ...e(Me),
                [De()]: Number(Be.currentTarget.value)
              }
            })), Z("input", V, (Be) => g({
              [e(Qe)]: {
                ...e(Me),
                [De()]: Number(Be.currentTarget.value)
              }
            })), w(oe, Le);
          });
          var at = v(Fe, 2);
          let vt;
          var At = f(at);
          L(
            (oe, ee) => {
              C(Ie, `${s[e(Ne).dark].title ?? ""} `), C(fe, e(d)), C(Ee, s[e(Ne).dark].note), vt = Xt(at, "", vt, oe), C(At, ee);
            },
            [
              () => ({ background: x(e(Me)) }),
              () => x(e(Me))
            ]
          ), w(Ge, ot);
        });
        var H = v(ye, 2), G = v(f(H), 4);
        let tt;
        var $ = f(G), J = f($), he = v($, 2);
        Ze(he, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => S("blurEdge"));
        var ke = v(H, 2), de = v(f(ke), 4);
        Et(de, 21, () => l, Da, (Ge, Ne) => {
          var Qe = /* @__PURE__ */ W(() => ls(e(Ne), 2));
          let Me = () => e(Qe)[0], Xe = () => e(Qe)[1];
          var ot = kw(), wt = f(ot), Ie = f(wt), Ve = v(wt);
          L(() => {
            C(Ie, Me()), C(Ve, ` — ${Xe() ?? ""}`);
          }), w(Ge, ot);
        });
        var ie = v(ke, 2), _e = v(f(ie), 4), We = f(_e), ge = v(We, 2), Ae = v(ge, 2), ce = f(Ae), we = v(_e, 2);
        L(() => {
          C(le, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), C(re, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), tt = Ke(G, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: e(i).blurEdge !== ts.blurEdge }), Nh(J, e(i).blurEdge), C(ce, e(u) ? "Copied" : "Copy"), fr(we, e(b));
        }), Z("click", X, A), Z("change", J, (Ge) => g({ blurEdge: Ge.currentTarget.checked })), Z("click", We, () => k(hr)), Z("click", ge, () => k(ts)), Z("click", Ae, z);
      }
      w(B, U);
    };
    K(O, (B) => {
      e(c) && B(N);
    });
  }
  L(() => {
    T = Ke(I, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), ve(j, "title", e(c) ? "Fold away" : "Open"), C(D, e(c) ? "–" : "+");
  }), sd("innerWidth", (B) => _(m, B, !0)), Z("click", j, () => _(c, !e(c))), w(n, I), jt();
}
Wt(["click", "input", "change"]);
function Nl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Tw(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Aw(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Rw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Pw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), zw = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Ow = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Lw = /* @__PURE__ */ M("<h2> </h2>"), Cw = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Nw = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Iw = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Dw = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), Fw = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), jw = /* @__PURE__ */ M("<!> <!> <!>", 1), Bw = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Hw = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), qw = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Ww = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Yw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Uw = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Kw = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Gw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Xw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Vw = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Jw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Zw = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Qw = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function $w(n, t) {
  Ft(t, !0);
  const a = location.pathname === "/tune", r = new op("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? Cm : U1);
  let o = /* @__PURE__ */ Q("grid"), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Q(Gt([])), u = /* @__PURE__ */ Q(null), d = /* @__PURE__ */ Q(null), m = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Q(null), p = /* @__PURE__ */ Q(null), x = /* @__PURE__ */ Q(null), b = /* @__PURE__ */ Q(null), g = /* @__PURE__ */ Q(null), k = /* @__PURE__ */ Q(!1), S = /* @__PURE__ */ Q(!1), A = /* @__PURE__ */ Q(!1), z = /* @__PURE__ */ Q(!1), I = /* @__PURE__ */ Q(Gt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ Q(null), P = /* @__PURE__ */ Q(null), j = /* @__PURE__ */ Q(null), D = /* @__PURE__ */ Q(0);
  function O() {
    const R = new URLSearchParams(location.search).get("person");
    return !R || !/^[1-9][0-9]*$/.test(R) ? {} : (history.replaceState(null, "", location.pathname), { person: [R] });
  }
  let N = /* @__PURE__ */ Q(null), B = /* @__PURE__ */ Q(Gt(O())), U = /* @__PURE__ */ Q("newest");
  const q = /* @__PURE__ */ W(() => e(U) === "newest" || e(U) === "oldest");
  let ne = /* @__PURE__ */ Q(Gt(
    Tp()
    // how much each style counts in Best photos, remembered too
  ));
  const le = /* @__PURE__ */ W(() => e(N)?.mix?.sorts.includes(e(U)) ? e(N).mix.groups : null);
  let X = /* @__PURE__ */ Q(Gt(
    iv()
    // "above" their days, "beside" them, or "off"
  )), re = /* @__PURE__ */ Q(Gt(Yb())), ye = /* @__PURE__ */ Q(Gt(
    v1()
    // how large the photographs are drawn, remembered too
  )), H = /* @__PURE__ */ Q(null), G = /* @__PURE__ */ Q(null), $ = /* @__PURE__ */ Q(null), J = /* @__PURE__ */ Q(null), he = /* @__PURE__ */ Q(Gt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ke = /* @__PURE__ */ W(() => e($) ? e(J) : e(G)), de = /* @__PURE__ */ W(() => e($) ? e(he) : e(I)), ie = /* @__PURE__ */ W(() => e(o) === "grid" && !e($) && e(I).total === null ? e(P) : null);
  let _e = /* @__PURE__ */ Q(null), We = /* @__PURE__ */ Q(!1), ge = /* @__PURE__ */ Q(Gt([])), Ae = /* @__PURE__ */ Q(null), ce = null;
  const we = /* @__PURE__ */ W(() => dc[e(l)]), Ze = /* @__PURE__ */ W(() => e(we).table !== !1), tt = /* @__PURE__ */ W(() => e(Ze) || e(we).tree === !0), Ge = /* @__PURE__ */ W(() => e(we).sheet !== !1 && (e(d) !== null || !e(tt))), Ne = /* @__PURE__ */ W(() => ({
    sort: e(U),
    ...e(le) && { mix: gc(vc(e(ne), e(le))) },
    ...Object.fromEntries(Object.entries(e(B)).filter(([, R]) => R.length > 0))
  })), Qe = /* @__PURE__ */ W(() => ({ ...e(Ne), ...Cl(e(re)) })), Me = /* @__PURE__ */ W(() => e(B).kind?.length ? { kind: e(B).kind } : {}), Xe = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e($)?.day, ...e(Me) })), ot = /* @__PURE__ */ W(() => ({ ...e(Xe), ...Cl(e(re)) })), wt = /* @__PURE__ */ W(() => e(re).on ? "deck" : "plain"), Ie = /* @__PURE__ */ W(() => e(ge).map((R) => R.key)), Ve = /* @__PURE__ */ W(() => x_(e(ge))), fe = /* @__PURE__ */ W(() => Bd(e(re)));
  Pt(() => {
    e(fe), bn(() => {
      _(ge, [], !0), e(
        j
        // it would bring back stacks that are gone
      )?.undo && _(j, null);
    });
  }), Pt(() => {
    e(Qe), bn(() => {
      _(Ae, null);
    });
  });
  const me = (R) => e(o) === "grid" ? `grid:${JSON.stringify(R)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ee = /* @__PURE__ */ W(() => me(e(Ne))), Fe = /* @__PURE__ */ W(() => me(e(Qe))), at = /* @__PURE__ */ W(() => e(we).rule === !1 || e(m).size === 0 ? [] : e(c).filter((R) => e(m).has(R.key)).map((R) => e(we).toRule(R, e(i))).filter((R) => R && yd(e(p)?.rules ?? [], R) !== "exclude")), vt = /* @__PURE__ */ W(() => (e(p)?.rules ?? []).filter((R) => R.decision === "exclude" && R.term?.column === "dir_under").map((R) => String(R.term.value).replace(/[\\/]+$/, "").toLowerCase())), At = ev();
  function oe(R, ue = null) {
    const { text: Re, again: dt, soon: Lt } = Vm(R, gn);
    if (gn && ue && dt && e(o) === "grid" && !e($) && e(I).total === null) {
      const an = String(R).includes("/api/") ? "Your photos did not load" : Re;
      _(
        P,
        {
          text: an,
          soon: Lt,
          retries: new Set(e(P)?.retries).add(ue)
        },
        !0
      );
      return;
    }
    const cn = new Set(e(T)?.retries);
    ue && dt && cn.add(ue), _(T, { text: Re, retries: cn }, !0);
  }
  function ee() {
    const { retries: R } = e(T);
    _(T, null);
    for (const ue of R) ue();
  }
  function Te() {
    for (const R of e(P).retries) R();
  }
  Pt(() => {
    if (!e(ie)?.soon) return;
    const R = setInterval(() => document.hidden || Te(), 2e4);
    return () => clearInterval(R);
  });
  async function De(R, ue = null) {
    try {
      return e(T)?.retries.size || _(T, null), await R();
    } catch (Re) {
      return oe(Re, ue), null;
    }
  }
  function ct(R, { undo: ue = null } = {}) {
    _(j, { text: R, undo: ue }, !0);
  }
  const yt = () => e(ke)?.refresh();
  async function He(R) {
    const ue = await R;
    return e(T)?.retries.has(yt) && _(T, null), ue;
  }
  function Le({ error: R, ...ue }) {
    return R && oe(R, yt), ue;
  }
  const ut = cd(
    () => {
      _(S, !0), De(async () => {
        const R = e(d), ue = R?.at === "end" || R?.at === void 0 ? void 0 : 0, { stale: Re, value: dt } = await At(() => Jt.counts(R, ue));
        Re || (_(p, dt, !0), _(x, R, !0));
      }).finally(() => {
        _(S, !1);
      });
    },
    220
  );
  async function gt() {
    _(b, "loading");
    const R = await De(() => Jt.files());
    _(b, R, !0), _(k, !1), _(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function St(R = !1) {
    if (e(o) !== "triage" || !e(Ze)) {
      _(c, [], !0);
      return;
    }
    _(z, !0);
    const ue = e(we).name === "source_folder" && e(i) ? { root: e(i) } : {};
    R && (ue.live = "1");
    const Re = await De(() => Jt.screen(e(we).name, ue));
    _(c, Re?.rows ?? [], !0), _(z, !1);
  }
  let ft = !1;
  Pt(() => {
    e(l), e(o), bn(() => {
      _(u, null), _(d, null), _(i, null), mt(), e(o) === "triage" && (St(), ut.now(), ft || (ft = !0, gt()));
    });
  }), Pt(() => {
    e(i), bn(() => {
      e(o) === "triage" && (mt(), St());
    });
  });
  async function V() {
    await De(
      async () => {
        _(N, await Jt.facets(), !0);
      },
      V
    );
  }
  wn(V), Pt(() => {
    if (!e(N)) return;
    const R = e(N).stacking?.levels ?? [];
    bn(() => {
      const ue = Ub(e(re), R);
      ue !== e(re) && _(re, au(ue), !0);
    });
  });
  function be(R, ue) {
    _(B, { ...e(B), [R]: ue }, !0);
  }
  function Be(R) {
    if (e(we).sheet !== !1) {
      if (e(we).drill && !e(i)) {
        _(u, R.key, !0), _(
          d,
          {
            ...e(we).toRule(R, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(i, R.key, !0), ut();
        return;
      }
      _(u, R.key, !0), _(
        d,
        {
          ...e(we).toRule(R, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function $e(R, ue, Re) {
    const dt = new Set(e(m)), Lt = !dt.has(R.key), cn = Re && e(h) !== null ? e(c).findIndex((ln) => ln.key === e(h)) : -1, [an, rn] = cn < 0 ? [ue, ue] : cn < ue ? [cn, ue] : [ue, cn];
    for (let ln = an; ln <= rn; ln++)
      Lt ? dt.add(e(c)[ln].key) : dt.delete(e(c)[ln].key);
    _(m, dt, !0), _(h, R.key, !0);
  }
  function mt() {
    _(m, /* @__PURE__ */ new Set(), !0), _(h, null);
  }
  function _t(R) {
    _(d, R, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(R = !1) {
    _(d, null), _(u, null), R && _(i, null), ut.now();
  }
  async function Tt() {
    _(
      k,
      !0
      // the distinct-content number now says so on its face
    ), gi(D), await St(), ut.now();
  }
  async function Ce() {
    if (!e(d)) return;
    _(A, !0);
    const R = e(d).at === "end" ? void 0 : 0, ue = await De(() => Jt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      },
      R
    ));
    _(A, !1), ue && (_(d, null), _(u, null), await Tt());
  }
  async function ht() {
    const R = e(at);
    if (!R.length) {
      mt();
      return;
    }
    _(A, !0);
    for (const ue of R)
      if (!await De(() => Jt.addRule({
        column: ue.column,
        op: ue.op,
        value: ue.value,
        decision: "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      }))) break;
    _(A, !1), mt(), _(d, null), _(u, null), await Tt();
  }
  async function Nt(R) {
    if (!R || zi(e(vt), R)) return;
    _(A, !0);
    const ue = await De(() => Jt.addRule({
      column: "dir_under",
      op: "=",
      value: R,
      decision: "exclude",
      note: `screen ${e(we).id} ${e(we).title}`
    }));
    _(A, !1), ue && await Tt();
  }
  const Rt = (R) => Nt(wd(R.p ?? "")), kt = (R) => Nt(R.key);
  async function xe(R) {
    _(A, !0), await De(() => Jt.deleteRule(R.id)), _(A, !1), await Tt();
  }
  async function Oe(R, ue) {
    _(A, !0), await De(() => Jt.moveRule(R.id, ue)), _(A, !1), await Tt();
  }
  async function Ue() {
    await De(async () => {
      _(N, await Jt.facets(), !0);
    });
  }
  async function Pe(R, ue) {
    const Re = await De(() => Jt.override(R.s, ue));
    return Re ? (_(k, !0), ut(), Re.decision) : R.o ?? null;
  }
  let rt = /* @__PURE__ */ Q(null);
  const it = 15e3;
  let et = !1;
  const bt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Bt = gn && Um() && (bt || navigator.serviceWorker.controller) ? Km({
    onState: (R) => _(rt, R, !0),
    onSaid: xt,
    views: Dt
  }) : null;
  function Dt() {
    const R = Cl(e(re)), ue = (Re) => ({
      sort: Re,
      ...e(N)?.mix?.sorts.includes(Re) && { mix: gc(vc(e(ne), e(N).mix.groups)) }
    });
    return [
      () => Gl("/api/facets"),
      ...[
        { ...ue("newest"), ...R },
        { ...ue("oldest"), ...R },
        { ...ue("best"), ...R },
        ...e(re).on ? [ue("newest")] : []
      ].map((Re) => (dt) => Gl("/api/photos", xn(Re, dt)))
    ];
  }
  function xt({ signedOut: R, released: ue, changed: Re }) {
    R ? location.replace("/login") : ue && performance.now() < it && !e(H) && !e(_e) && !e(We) && !e($) && !window.scrollY ? location.reload() : Re && (et = !0, zt());
  }
  async function zt() {
    !et || e(H) || (et = !1, e($) && e(G)?.refresh(), e(ke)?.refresh(), _(N, await Jt.facets().catch(() => null) ?? e(N), !0));
  }
  Pt(() => {
    e(H) || bn(zt);
  });
  let Ht = !1;
  Pt(() => {
    Ht || !Bt || !e(N) || e(I).total === null || (Ht = !0, Bt.start(bt).catch(() => {
    }));
  });
  async function qt() {
    const R = !!Bt?.halt();
    await De(() => Jt.signOut(R)) === null && Bt?.resume();
  }
  const xn = (R, ue) => ({ limit: ue ? 1e3 : 200, ...R, ...ue || {} });
  async function kn(R) {
    if (e(o) !== "grid") return Jt.page(e(d), R);
    const ue = e(Fe), Re = await He(Jt.photos(xn(e(Qe), R)));
    return e(ge).length && ue === e(Fe) && _(ge, w_(e(ge), Re.photos.map(ws)), !0), Re;
  }
  const Zn = (R) => R.m ?? [{ id: R.id, s: R.s, w: R.w, h: R.h }];
  function Dn(R, ue, Re, dt = !1) {
    if (e(o) === "grid") {
      if (e(We) && !e($)) {
        if (dt && e(Ae) !== null) {
          const Lt = e(G)?.itemsBetween(e(Ae), Re) ?? [];
          _(ge, Rl(e(ge), Lt.map(ws), !Zt(R)), !0);
        } else
          _(ge, Lc(e(ge), ws(R)), !0);
        _(Ae, Re, !0);
        return;
      }
      Vt(R, ue, Re);
      return;
    }
    De(() => Jt.revealOrigin(R.id));
  }
  function Vt(R, ue, Re) {
    _(
      H,
      {
        name: R.k ?? null,
        frames: Zn(R),
        cover: R.id,
        origin: ue && Db(ue),
        prints: ue ? Fb(ue) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Zt = (R) => e(ge).some((ue) => ue.key === $o(R));
  function Sn(R, ue) {
    ce = {
      from: e(ge),
      adding: R === null || !Zt(R)
    }, ue !== null && _(Ae, ue, !0);
  }
  function qa(R) {
    _(ge, Rl(ce.from, R.map(ws), ce.adding), !0);
  }
  function un() {
    ce = null;
  }
  function en() {
    _(ge, [], !0), _(Ae, null);
  }
  function tn() {
    const R = e(ge);
    en(), !(R.length < 2) && ct("Selection cleared", {
      undo: () => {
        _(We, !0), _(ge, R, !0);
      }
    });
  }
  function ta(R, ue) {
    _(We, !0), _(ge, Lc(e(ge), ws(R)), !0), _(Ae, ue, !0);
  }
  async function na(R, ue = !1) {
    const Re = e(Fe), { from: dt, items: Lt } = await e(G)?.dayAround(R) ?? { from: R, items: [] };
    !Lt.length || Re !== e(Fe) || (_(We, !0), _(ge, Rl(e(ge), Lt.map(ws), ue || !Lt.every(Zt)), !0), _(Ae, dt, !0));
  }
  function mn(R, ue) {
    e(We) ? na(ue) : R && Mt({ day: R }, ue);
  }
  const la = /* @__PURE__ */ W(() => e(H) !== null && Nl(e(H).at, -1, e(de).count, e(de).exhausted) !== null), tr = /* @__PURE__ */ W(() => e(H) !== null && Nl(e(H).at, 1, e(de).count, e(de).exhausted) !== null), Gn = 120;
  let je = !1, ga = 0;
  async function Dr(R, ue = !1) {
    const Re = performance.now();
    if (!e(H) || je || ue && Re - ga < Gn) return;
    const dt = Nl(e(H).at, R, e(de).count, e(de).exhausted);
    if (dt !== null) {
      ga = Re, je = !0;
      try {
        const Lt = await e(ke)?.walkTo(dt);
        if (!Lt || !e(H)) return;
        Vt(Lt.item, Lt.tile, dt), e(H).still = !0;
      } finally {
        je = !1;
      }
    }
  }
  Pt(() => {
    const R = e(H)?.at;
    if (R === void 0 || gn && !e(H).still) return;
    const ue = setTimeout(
      () => {
        for (const Re of [R + 1, R - 1]) {
          const dt = Re >= 0 && Re < e(de).count ? e(ke)?.tileAt(Re)?.item : null;
          dt && !(gn && dt.m) && (new Image().src = Go(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(ue);
  });
  async function Fr() {
    const R = e(H)?.at ?? null;
    _(H, null), await Cr(), R !== null && e(ke)?.focusTile(R);
  }
  function yr(R) {
    De(() => Jt.revealPhoto(R.id));
  }
  let ia = /* @__PURE__ */ Q(!1);
  const jr = (R) => xr(() => Jt.fixStack(R));
  async function xr(R) {
    if (e(ia)) return !1;
    _(ia, !0);
    try {
      return await De(async () => (await R(), !0)) ? (e(
        $
        // hidden, so it waits until it is shown
      ) && e(G)?.refresh(), await e(ke)?.refresh(), !0) : !1;
    } finally {
      _(ia, !1);
    }
  }
  async function nr(R, ue) {
    const { frames: Re, cover: dt, taken: Lt } = e(H), cn = R === "cover" ? f0(Re, ue) : R === "remove" ? h0(ue) : v0(Re, Lt);
    if (!await jr(cn)) return;
    ct(R === "reset" && Re.length === 1 ? "Put back in its stack" : Br[R]);
    const an = R === "remove" ? Re.filter((ln) => ln.id !== ue.id) : Re, rn = R === "cover" ? ue : an.find((ln) => ln.id === dt) ?? an[0];
    await vs(rn) && (e(H).taken = R === "remove" ? [...Lt, ue.s] : R === "reset" ? [] : Lt);
  }
  async function vs(R) {
    if (!e(H)) return !1;
    const ue = R ? await e(ke)?.indexOf(R.id) ?? -1 : -1;
    if (!e(H)) return !1;
    if (ue < 0)
      return _(H, null), !1;
    const { item: Re, tile: dt } = e(ke).tileAt(ue);
    return Vt(Re, dt, ue), e(H).still = !0, !0;
  }
  const Br = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Hr = "out", ar = /* @__PURE__ */ W(() => e(B).kind?.includes(Hr) ?? !1);
  async function qr(R, ue) {
    if (!await xr(() => Jt.takeOut(R, ue))) return !1;
    ct(`${pt(R.length)} ${R.length === 1 ? "photo" : "photos"} ${ue ? "taken out" : "put back"}`, { undo: () => qr(R, !ue) }), await V();
    const Re = e(N)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(ar) && !Re.some((dt) => dt.value === Hr) && be("kind", []), !0;
  }
  async function Ys() {
    await qr(e(ge).flatMap((R) => R.shas), !e(ar)) && en();
  }
  async function Wr(R) {
    const { frames: ue, cover: Re } = e(H);
    if (!await qr([R.s], !e(ar))) return;
    const dt = ue.filter((Lt) => Lt.id !== R.id);
    await vs(dt.find((Lt) => Lt.id === Re) ?? dt[0]);
  }
  let Wa = /* @__PURE__ */ Q([]), ka = !1;
  const Yr = /* @__PURE__ */ W(() => Tw(e(ge).length ? e(Wa) : [], e(B)));
  Pt(() => {
    e(ge), (!gn || ro) && bn(ca);
  });
  async function ca() {
    if (ka) return;
    ka = !0;
    let R = null;
    try {
      for (; R !== e(ge); )
        R = e(ge), _(Wa, R.length ? (await Jt.whoIn(R.flatMap((ue) => ue.shas))).people : []);
    } catch {
      _(Wa, []);
    } finally {
      ka = !1;
    }
  }
  async function kr({ id: R, name: ue }) {
    const Re = e(ge).flatMap((an) => an.shas);
    let dt;
    if (!await xr(async () => dt = await Jt.notIn(R, Re))) return;
    en(), ct(`${ue} taken off ${pt(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Ur(R, ue, Re, dt) }), await V();
    const Lt = e(N)?.dimensions.find((an) => an.name === "person")?.options ?? [], cn = Aw(e(B), Lt.map((an) => an.value));
    cn && be("person", cn);
  }
  async function Ur(R, ue, Re, dt) {
    await xr(() => Jt.undoNotIn(dt.undo)) && (ct(`${ue} put back`), await De(async () => {
      let Lt = !1;
      for (; ; ) {
        const { people: cn, matching: an } = await Jt.whoIn(Re);
        if (!an || cn.find((rn) => rn.id === R)?.photos >= dt.photos) break;
        Lt = !0, await new Promise((rn) => setTimeout(rn, 1e3));
      }
      Lt && await e(ke)?.refresh();
    }), await V());
  }
  async function Kr() {
    const [R] = e(ge)[0].ids, { photos: ue } = e(Ve);
    if (!await jr(d0(e(ge)))) return;
    en(), ct(`Stacked ${pt(ue)} photos`);
    const Re = await e(G)?.indexOf(R) ?? -1;
    Re >= 0 && e(G).flash(Re);
  }
  function nn(R, ue, Re, dt, Lt) {
    _(_e, { item: R, tile: ue, at: Re, x: dt, y: Lt }, !0);
  }
  function Ca() {
    const R = e(_e)?.at ?? null;
    _(_e, null), R !== null && e(ke)?.focusTile(R);
  }
  function Qn({ item: R, tile: ue, at: Re }) {
    return [
      {
        label: R.m?.length > 1 ? "Open stack" : "Open",
        run: () => Vt(R, ue, Re)
      },
      ...e($) ? [] : [
        {
          label: "Same day",
          run: () => Mt({ photo: R.id }, Re)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => yr(R) }],
      ...e($) ? [] : [
        {
          label: Zt(R) ? "Deselect" : "Select",
          run: () => ta(R, Re)
        }
      ],
      ...e(We) && !e($) && e(q) && e(X) !== "off" ? [{ label: "Select whole day", run: () => na(Re, !0) }] : []
    ];
  }
  const Ya = (R) => Jt.day({ photo: R, ...e(Me) }).catch(() => null), te = (R) => location.pathname + (R ? `?day=${R}` : "");
  async function ze(R, ue) {
    const Re = await De(() => Jt.day({ ...R, ...e(Me) }), ue);
    return Re && !Re.day && ct("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let qe = null;
  async function Mt(R, ue) {
    const Re = await ze(R, () => Mt(R, ue));
    if (!Re || e($)) return;
    const dt = R.photo ?? null;
    _(H, null), qe = ue, e(
      G
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", te(Re.day)), _($, { ...Re, photo: dt }, !0);
  }
  async function It(R) {
    const ue = await ze({ day: R }, () => It(R));
    !ue || !e($) || (history.replaceState({ ...history.state, photo: null }, "", te(ue.day)), _($, { ...ue, photo: null }, !0));
  }
  function Kt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", te(null)), dn();
  }
  async function dn() {
    _(H, null), _(_e, null), e($) && (_($, null), await Cr(), qe !== null && e(G)?.flash(qe), qe = null);
  }
  async function Fn() {
    const R = new URLSearchParams(location.search).get("day"), ue = R ? await ze({ day: R }, Fn) : null;
    if (!ue) {
      dn();
      return;
    }
    _(H, null), _(_e, null), _($, { ...ue, photo: history.state?.photo ?? null }, !0);
  }
  wn(Fn), Pt(() => {
    const R = e($)?.photo, ue = e(J);
    !R || !ue || bn(async () => {
      const Re = await ue.indexOf(R);
      Re < 0 || e($)?.photo !== R || (await ue.walkTo(Re), ue.flash(Re));
    });
  });
  const rr = (R) => He(Jt.photos({ limit: 500, ...e(ot), ...R || {} }));
  async function Gr() {
    const { photos: R } = e(Ve);
    try {
      await navigator.clipboard.writeText(S_(
        {
          stacking: e(re),
          sort: e(U),
          filters: e(B)
        },
        e(ge)
      )), ct(`Copied the ${R === 1 ? "id" : "ids"} of ${pt(R)} ${R === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ua(R) {
    R.key !== "Escape" || e(o) !== "grid" || e(H) || e(_e) || document.querySelector(".popover") || (e($) ? Kt() : e(ge).length ? tn() : _(We, !1));
  }
  Pt(() => {
    document.title = e($) ? `${gr(e($).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var hn = Qw();
  Ct("popstate", pn, Fn), Ct("keydown", pn, ua, !0);
  var yn = Je(hn);
  {
    var jn = (R) => {
      var ue = zw(), Re = f(ue);
      {
        var dt = (an) => {
          var rn = Rw();
          w(an, rn);
        }, Lt = (an) => {
          var rn = Pw(), ln = Je(rn), $n = f(ln), vn = v(ln, 2);
          L(() => C($n, e(ie).text)), Z("click", vn, Te), w(an, rn);
        };
        K(Re, (an) => {
          e(ie).soon ? an(dt) : an(Lt, -1);
        });
      }
      var cn = v(Re, 2);
      Z("click", cn, qt), w(R, ue);
    }, sr = (R) => {
      var ue = ha(), Re = Je(ue);
      {
        let dt = /* @__PURE__ */ W(() => e(q) ? e(X) : null), Lt = /* @__PURE__ */ W(() => !gn && e(re).on && e(ge).length > 1 ? Kr : null), cn = /* @__PURE__ */ W(() => ro ? Ys : null), an = /* @__PURE__ */ W(() => gn ? qt : null), rn = /* @__PURE__ */ W(() => ro ? () => location.assign("/people") : null);
        kh(Re, () => e(s), (ln, $n) => {
          $n(ln, {
            get facets() {
              return e(N);
            },
            get filters() {
              return e(B);
            },
            get sort() {
              return e(U);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(re);
            },
            get total() {
              return e(de).total;
            },
            get tiles() {
              return e(de).tiles;
            },
            get stacked() {
              return e(de).stacked;
            },
            get loading() {
              return e(de).loading;
            },
            get day() {
              return e($);
            },
            onday: It,
            onleaveday: Kt,
            get selecting() {
              return e(We);
            },
            get selectedTally() {
              return e(Ve);
            },
            onfilter: be,
            onsort: (vn) => _(U, vn, !0),
            get mixes() {
              return e(le);
            },
            get mix() {
              return e(ne);
            },
            onmix: (vn) => _(ne, Ap(vn), !0),
            ondates: (vn) => _(X, cv(vn), !0),
            onstack: (vn) => _(re, au(vn), !0),
            get size() {
              return e(ye);
            },
            onzoom: (vn) => _(ye, g1(vn), !0),
            onclear: () => _(B, {}, !0),
            onselecting: (vn) => {
              _(We, vn, !0), vn || tn();
            },
            oncopy: Gr,
            get onstackthese() {
              return e(Lt);
            },
            get ontakeout() {
              return e(cn);
            },
            get seeingOut() {
              return e(ar);
            },
            get who() {
              return e(Yr);
            },
            onnot: kr,
            get fixing() {
              return e(ia);
            },
            ondeselect: tn,
            ontriage: () => _(o, "triage"),
            get onsignout() {
              return e(an);
            },
            get onpeople() {
              return e(rn);
            },
            get keeping() {
              return e(rt);
            },
            onkeep: (vn) => Bt.keep(vn),
            onlookkeep: () => Bt.look()
          });
        });
      }
      w(R, ue);
    };
    K(yn, (R) => {
      e(ie) ? R(jn) : e(o) === "grid" && R(sr, 1);
    });
  }
  var Xr = v(yn, 2);
  {
    var Us = (R) => {
      Ew(R, {});
    };
    K(Xr, (R) => {
      a && R(Us);
    });
  }
  var Sr = v(Xr, 2);
  let Sa;
  var y = f(Sr);
  {
    var E = (R) => {
      var ue = Bw(), Re = f(ue), dt = v(Re, 4);
      Et(dt, 21, () => dc, Da, (Mn, Hn, Ka) => {
        var _n = Ow();
        let da;
        var Na = f(_n), or = f(Na), qn = v(Na, 1, !0);
        L(() => {
          da = Ke(_n, 1, "nav svelte-1n46o8q", null, da, { on: Ka === e(l) }), ve(_n, "aria-current", Ka === e(l) ? "page" : void 0), C(or, e(Hn).id), C(qn, e(Hn).title);
        }), Z("click", _n, () => _(l, Ka, !0)), w(Mn, _n);
      });
      var Lt = v(dt, 2);
      {
        var cn = (Mn) => {
          var Hn = Lw(), Ka = f(Hn);
          L(() => C(Ka, e(we).picker)), w(Mn, Hn);
        };
        K(Lt, (Mn) => {
          e(we).picker && Mn(cn);
        });
      }
      var an = v(Lt, 2);
      {
        var rn = (Mn) => {
          var Hn = jw(), Ka = Je(Hn);
          {
            var _n = (qn) => {
              var aa = Dw(), ra = f(aa);
              {
                var Ia = (Xa) => {
                  var Va = Cw(), sa = Je(Va), Ja = /* @__PURE__ */ W(() => lt.bind(null, !0)), Xs = v(sa, 2), Vs = f(Xs);
                  L(() => C(Vs, `in ${e(i) ?? ""}`)), Z("click", sa, function(...Js) {
                    e(Ja)?.apply(this, Js);
                  }), w(Xa, Va);
                }, Ga = (Xa) => {
                  var Va = Iw(), sa = Je(Va), Ja = f(sa), Xs = v(sa, 2);
                  {
                    var Vs = (Js) => {
                      var Gd = Nw();
                      w(Js, Gd);
                    };
                    K(Xs, (Js) => {
                      e(c)[0]?.scope === "whole inventory" && Js(Vs);
                    });
                  }
                  L(() => C(Ja, e(we).relive)), Z("click", sa, () => St(!0)), w(Xa, Va);
                };
                K(ra, (Xa) => {
                  e(we).drill && e(i) ? Xa(Ia) : Xa(Ga, -1);
                });
              }
              w(qn, aa);
            };
            K(Ka, (qn) => {
              (e(we).drill && e(i) || e(we).relive) && qn(_n);
            });
          }
          var da = v(Ka, 2);
          {
            var Na = (qn) => {
              var aa = Fw();
              w(qn, aa);
            };
            K(da, (qn) => {
              e(z) && qn(Na);
            });
          }
          var or = v(da, 2);
          {
            let qn = /* @__PURE__ */ W(() => e(p)?.rules ?? []);
            tw(or, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(we);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(m);
              },
              get rules() {
                return e(qn);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: $e
            });
          }
          w(Mn, Hn);
        };
        K(an, (Mn) => {
          e(Ze) && Mn(rn);
        });
      }
      var ln = v(an, 2);
      {
        var $n = (Mn) => {
          mw(Mn, {
            get root() {
              return Fs;
            },
            get version() {
              return e(D);
            },
            get excludedDirs() {
              return e(vt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(A);
            },
            onload: (Hn) => De(() => Jt.tree(Hn)),
            onpick: Be,
            onexclude: kt
          });
        };
        K(ln, (Mn) => {
          e(we).tree && Mn($n);
        });
      }
      var vn = v(ln, 2);
      {
        let Mn = /* @__PURE__ */ W(() => e(p)?.rules ?? []), Hn = /* @__PURE__ */ W(() => e(p)?.unmatched ?? null);
        b_(vn, {
          get rules() {
            return e(Mn);
          },
          get unmatched() {
            return e(Hn);
          },
          get busy() {
            return e(A);
          },
          ondelete: xe,
          onmove: Oe
        });
      }
      var Ua = v(vn, 2);
      u_(Ua, { oncomplete: Ue }), Z("click", Re, () => _(o, "grid")), w(R, ue);
    };
    K(y, (R) => {
      e(o) === "triage" && R(E);
    });
  }
  var F = v(y, 2), Y = f(F);
  {
    var ae = (R) => {
      var ue = Kw(), Re = Je(ue), dt = f(Re), Lt = v(Re, 2), cn = f(Lt), an = v(Lt, 2);
      dp(an, {
        get counts() {
          return e(p);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(g);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(S);
        },
        onfiles: gt
      });
      var rn = v(an, 2);
      {
        var ln = (_n) => {
          $0(_n, {});
        };
        K(rn, (_n) => {
          e(we).name === "dimensions" && _n(ln);
        });
      }
      var $n = v(rn, 2);
      {
        var vn = (_n) => {
          var da = Hw(), Na = f(da), or = f(Na), qn = v(Na, 2), aa = f(qn);
          {
            var ra = (sa) => {
              var Ja = fn("Already excluded.");
              w(sa, Ja);
            }, Ia = (sa) => {
              var Ja = fn();
              L(
                (Xs, Vs) => C(Ja, `Saves ${Xs ?? ""} exclude ${e(at).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Vs ?? ""}`),
                [
                  () => pt(e(at).length),
                  () => e(at).length < e(m).size ? ` ${pt(e(m).size - e(at).length)} already excluded.` : ""
                ]
              ), w(sa, Ja);
            };
            K(aa, (sa) => {
              e(at).length ? sa(Ia, -1) : sa(ra);
            });
          }
          var Ga = v(qn, 2), Xa = f(Ga), Va = v(Ga, 2);
          L(
            (sa, Ja) => {
              C(or, `${sa ?? ""} ticked`), Ga.disabled = e(A) || !e(at).length, C(Xa, Ja), Va.disabled = e(A);
            },
            [
              () => pt(e(m).size),
              () => e(A) ? "Saving…" : `Exclude ${pt(e(at).length)}`
            ]
          ), Z("click", Ga, ht), Z("click", Va, mt), w(_n, da);
        };
        K($n, (_n) => {
          e(m).size && _n(vn);
        });
      }
      var Ua = v($n, 2);
      {
        let _n = /* @__PURE__ */ W(() => e(x) === e(d) ? e(p) : null);
        v_(Ua, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(we);
          },
          get saving() {
            return e(A);
          },
          get counts() {
            return e(_n);
          },
          get busy() {
            return e(S);
          },
          onedit: _t,
          onconfirm: Ce,
          onclear: lt
        });
      }
      var Mn = v(Ua, 2);
      {
        var Hn = (_n) => {
          var da = qw(), Na = f(da), or = f(Na);
          {
            var qn = (ra) => {
              var Ia = fn("No kept files match.");
              w(ra, Ia);
            }, aa = (ra) => {
              var Ia = fn();
              L((Ga) => C(Ia, `${Ga ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => pt(e(I).total ?? e(I).count)]), w(ra, Ia);
            };
            K(or, (ra) => {
              e(I).exhausted && !e(I).count ? ra(qn) : ra(aa, -1);
            });
          }
          w(_n, da);
        }, Ka = (_n) => {
          var da = Uw(), Na = f(da);
          {
            var or = (aa) => {
              var ra = Ww();
              w(aa, ra);
            }, qn = (aa) => {
              var ra = Yw(), Ia = Je(ra), Ga = f(Ia), Xa = v(Ia, 2), Va = f(Xa);
              L(() => {
                C(Ga, `${e(we).prompt ?? ""} on the left`), C(Va, `Its files appear here${e(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), w(aa, ra);
            };
            K(Na, (aa) => {
              e(we).sheet === !1 ? aa(or) : aa(qn, -1);
            });
          }
          w(_n, da);
        };
        K(Mn, (_n) => {
          e(Ge) ? _n(Hn) : _n(Ka, -1);
        });
      }
      L(() => {
        C(dt, e(we).title), C(cn, e(we).blurb);
      }), w(R, ue);
    };
    K(Y, (R) => {
      e(o) === "triage" && R(ae);
    });
  }
  var pe = v(Y, 2);
  {
    var Se = (R) => {
      var ue = ha(), Re = Je(ue);
      vo(Re, () => e(o), (dt) => {
        {
          let Lt = /* @__PURE__ */ W(() => e(o) === "grid" ? e(fe) : ""), cn = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(p)?.page_paths ?? null), an = /* @__PURE__ */ W(() => e(o) === "triage"), rn = /* @__PURE__ */ W(() => e(o) === "grid" && e(We)), ln = /* @__PURE__ */ W(() => e(o) === "grid" ? e(wt) : "plain"), $n = /* @__PURE__ */ W(() => e(o) === "grid" ? e(ye) : void 0), vn = /* @__PURE__ */ W(() => !e($)), Ua = /* @__PURE__ */ W(() => e(o) === "grid" && e(q) ? e(U) : null), Mn = /* @__PURE__ */ W(() => e(o) === "grid" ? nn : null);
          Kn(
            tu(dt, {
              get key() {
                return e(Ee);
              },
              get grouped() {
                return e(Lt);
              },
              fetchPage: kn,
              get total() {
                return e(cn);
              },
              get triage() {
                return e(an);
              },
              get excludedDirs() {
                return e(vt);
              },
              get selecting() {
                return e(rn);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(ln);
              },
              get tall() {
                return e($n);
              },
              get active() {
                return e(vn);
              },
              get dated() {
                return e(Ua);
              },
              get dates() {
                return e(X);
              },
              onDay: mn,
              get onMenu() {
                return e(Mn);
              },
              onActivate: Dn,
              onOverride: Pe,
              onExcludeFolder: Rt,
              onSweepStart: Sn,
              onSweepMove: qa,
              onSweepEnd: un,
              onState: (Hn) => _(I, { ...e(I), ...Le(Hn) }, !0)
            }),
            (Hn) => _(G, Hn, !0),
            () => e(G)
          );
        }
      }), w(R, ue);
    };
    K(pe, (R) => {
      (e(Ge) || e(o) === "grid") && R(Se);
    });
  }
  var Ye = v(pe, 2);
  {
    var st = (R) => {
      var ue = Zw(), Re = f(ue);
      {
        var dt = (rn) => {
          var ln = Gw(), $n = v(Je(ln), 2);
          Z("click", $n, Kt), w(rn, ln);
        }, Lt = (rn) => {
          var ln = Xw(), $n = v(Je(ln), 2);
          Z("click", $n, () => _(B, {}, !0)), w(rn, ln);
        }, cn = /* @__PURE__ */ W(() => Object.values(e(B)).some((rn) => rn.length)), an = (rn) => {
          var ln = Jw(), $n = v(Je(ln), 2);
          {
            var vn = (Ua) => {
              var Mn = Vw();
              Z("click", Mn, () => location.assign("/add")), w(Ua, Mn);
            };
            K($n, (Ua) => {
              gn || Ua(vn);
            });
          }
          w(rn, ln);
        };
        K(Re, (rn) => {
          e($) ? rn(dt) : e(cn) ? rn(Lt, 1) : rn(an, -1);
        });
      }
      w(R, ue);
    };
    K(Ye, (R) => {
      e(o) === "grid" && e(de).total === 0 && !e(de).loading && R(st);
    });
  }
  var nt = v(Ye, 2);
  {
    var Ot = (R) => {
      {
        let ue = /* @__PURE__ */ W(() => JSON.stringify(e(Xe)));
        Kn(
          tu(R, {
            get key() {
              return e(ue);
            },
            get grouped() {
              return e(fe);
            },
            fetchPage: rr,
            get look() {
              return e(wt);
            },
            get tall() {
              return e(ye);
            },
            onMenu: nn,
            onActivate: Dn,
            onState: (Re) => _(he, { ...e(he), ...Le(Re) }, !0)
          }),
          (Re) => _(J, Re, !0),
          () => e(J)
        );
      }
    };
    K(nt, (R) => {
      e($) && R(Ot);
    });
  }
  var sn = v(Sr, 2);
  {
    var pa = (R) => {
      {
        let ue = /* @__PURE__ */ W(() => gn ? null : e(H).name), Re = /* @__PURE__ */ W(() => e($) ? null : (cn) => Mt({ photo: cn }, e(H).at)), dt = /* @__PURE__ */ W(() => gn ? null : yr), Lt = /* @__PURE__ */ W(() => ro ? Wr : null);
        X0(R, {
          get frames() {
            return e(H).frames;
          },
          get cover() {
            return e(H).cover;
          },
          get origin() {
            return e(H).origin;
          },
          get prints() {
            return e(H).prints;
          },
          get name() {
            return e(ue);
          },
          get still() {
            return e(H).still;
          },
          get fixing() {
            return e(ia);
          },
          onfix: nr,
          caption: Ya,
          get onsameday() {
            return e(Re);
          },
          get back() {
            return e(la);
          },
          get forward() {
            return e(tr);
          },
          onstep: Dr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Lt);
          },
          get seeingOut() {
            return e(ar);
          },
          onclose: Fr
        });
      }
    };
    K(sn, (R) => {
      e(H) && R(pa);
    });
  }
  var ma = v(sn, 2);
  {
    var on = (R) => {
      {
        let ue = /* @__PURE__ */ W(() => Qn(e(_e)));
        Ti(R, {
          get x() {
            return e(_e).x;
          },
          get y() {
            return e(_e).y;
          },
          get items() {
            return e(ue);
          },
          onclose: Ca
        });
      }
    };
    K(ma, (R) => {
      e(_e) && R(on);
    });
  }
  var Bn = v(ma, 2);
  let Ks;
  var Gs = f(Bn);
  {
    var Yd = (R) => {
      {
        let ue = /* @__PURE__ */ W(() => e(T)?.text), Re = /* @__PURE__ */ W(() => e(T)?.retries.size ? { label: "Try again", run: ee } : null);
        ru(R, {
          error: !0,
          get text() {
            return e(ue);
          },
          get action() {
            return e(Re);
          },
          onclose: () => _(T, null)
        });
      }
    };
    K(Gs, (R) => {
      e(T) && R(Yd);
    });
  }
  var Ud = v(Gs, 2);
  {
    var Kd = (R) => {
      var ue = ha(), Re = Je(ue);
      vo(Re, () => e(j), (dt) => {
        {
          let Lt = /* @__PURE__ */ W(() => e(j)?.text), cn = /* @__PURE__ */ W(() => e(j)?.undo ? { label: "Undo", run: e(j).undo } : null);
          ru(dt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(cn);
            },
            onclose: () => _(j, null)
          });
        }
      }), w(R, ue);
    };
    K(Ud, (R) => {
      e(j) && R(Kd);
    });
  }
  L(() => {
    Sa = Ke(Sr, 1, "shell", null, Sa, { bare: e(o) === "grid" }), Ks = Ke(Bn, 1, "status", null, Ks, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(H) || e(We) && !e($))
    });
  }), w(n, hn), jt();
}
Wt(["click"]);
const zo = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function su(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function ey(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function ou({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function ty(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const ny = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, lu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var ay = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), ry = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), sy = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), oy = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), ly = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), iy = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), cy = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), uy = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), dy = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), fy = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), hy = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), vy = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), gy = /* @__PURE__ */ M("<button><!> <!></button>"), py = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), my = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), _y = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), by = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), wy = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), yy = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), xy = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function ky(n, t) {
  Ft(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Q((() => {
    const fe = new URLSearchParams(location.search).get("list");
    return zo.find((me) => me.list === fe) ?? zo[0];
  })()), o = /* @__PURE__ */ Q([]), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(""), d = null, m = /* @__PURE__ */ Q(null), h = 0, p = /* @__PURE__ */ Q(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, b = /* @__PURE__ */ Q(!1), g = /* @__PURE__ */ Q(!1), k = /* @__PURE__ */ Q([]), S = /* @__PURE__ */ Q(""), A = /* @__PURE__ */ Q(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ W(() => e(g) || e(s).list === "rules");
  async function I(fe = !1) {
    if (fe && (e(c) || !e(l))) return;
    const me = fe ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Ee = await Jt.out({ list: e(s).list, ...fe ? e(l) : {} });
      if (me !== h) return;
      _(o, fe ? [...e(o), ...Ee.photos] : Ee.photos), _(l, Ee.next), Ee.counts && _(i, Ee.counts);
    } catch (Ee) {
      me === h && _(u, Ee.message, !0);
    } finally {
      me === h && _(c, !1);
    }
  }
  function T(fe) {
    history.replaceState(null, "", fe === zo[0] ? "/out" : `/out?list=${fe.list}`), _(s, fe), _(o, []), _(l, null), d = null, _(k, []), B(), scrollTo(0, 0), I();
  }
  async function P(fe, me) {
    B();
    const Ee = fe.shiftKey ? d : null;
    if (e(z)) {
      _(k, ey(e(k), su(e(o), me, Ee))), d = me;
      return;
    }
    const Fe = Ee === null ? !e(o)[me].hidden : e(o)[Ee].hidden, at = su(e(o), me, Ee);
    d = me;
    try {
      const vt = await Jt.hide(at, Fe);
      _(o, ty(e(o), vt.photos, vt.hidden)), _(i, { ...e(i), marked: vt.marked }), _(u, "");
    } catch (vt) {
      _(u, vt.message, !0);
    }
  }
  async function j(fe) {
    try {
      await navigator.clipboard.writeText(fe.join(`
`)), _(S, fe.length === 1 ? "ID copied" : `${pt(fe.length)} IDs copied`, !0), setTimeout(() => _(S, ""), 2e3);
    } catch (me) {
      _(u, me.message, !0);
    }
  }
  function D(fe) {
    _(g, fe, !0), _(k, []), d = null;
  }
  function O() {
    _(b, !1), B();
  }
  function N(fe, me) {
    if (fe.pointerType !== "mouse" || me.hidden && !e(b) || !me.th) return;
    const Ee = fe.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Fe = Ee.right + 540 < document.documentElement.clientWidth;
        _(p, {
          src: ou(me, { large: !0, show: e(b) }),
          x: Fe ? Ee.right + 10 : Math.max(10, Ee.left - 530),
          y: Math.max(10, Math.min(Ee.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function B() {
    clearTimeout(x), _(p, null);
  }
  wn(() => (document.title = "Triaged out", I(), B)), Pt(() => {
    if (e(o), !e(m) || !e(l)) return;
    const fe = new IntersectionObserver(([me]) => me.isIntersecting && I(!0), { rootMargin: "1200px" });
    return fe.observe(e(m)), () => fe.disconnect();
  });
  var U = xy();
  Ct("scroll", pn, B), Ct("blur", pn, O), Ct("visibilitychange", Du, () => document.hidden && O());
  var q = Je(U);
  fl(q, { title: "Triaged out" });
  var ne = v(q, 2), le = f(ne), X = f(le);
  Et(X, 17, () => zo, (fe) => fe.list, (fe, me) => {
    var Ee = ry(), Fe = f(Ee), at = v(Fe);
    {
      var vt = (At) => {
        var oe = ay(), ee = f(oe);
        L((Te) => C(ee, Te), [() => pt(e(i)[e(me).list])]), w(At, oe);
      };
      K(at, (At) => {
        e(i) && At(vt);
      });
    }
    L(() => {
      ve(Ee, "aria-pressed", e(me) === e(s)), C(Fe, e(me).title);
    }), Z("click", Ee, () => T(e(me))), w(fe, Ee);
  });
  var re = v(X, 2), ye = f(re);
  {
    var H = (fe) => {
      var me = sy();
      L(() => ve(me, "aria-pressed", e(g))), Z("click", me, () => D(!e(g))), w(fe, me);
    };
    K(ye, (fe) => {
      e(s).list !== "rules" && fe(H);
    });
  }
  var G = v(ye, 2), $ = f(G), J = v(le, 2), he = f(J), ke = v(he);
  {
    var de = (fe) => {
      var me = fn();
      L((Ee) => C(me, `Another ${Ee ?? ""} have no preview to show.`), [() => pt(e(i).no_preview)]), w(fe, me);
    };
    K(ke, (fe) => {
      e(s).list === "rules" && e(i)?.no_preview && fe(de);
    });
  }
  var ie = v(J, 2);
  {
    var _e = (fe) => {
      var me = oy();
      w(fe, me);
    }, We = (fe) => {
      var me = ly();
      w(fe, me);
    };
    K(ie, (fe) => {
      e(z) ? fe(_e) : e(s).list === "picked" && fe(We, 1);
    });
  }
  var ge = v(ie, 2);
  {
    var Ae = (fe) => {
      var me = iy();
      w(fe, me);
    };
    K(ge, (fe) => {
      e(b) && fe(Ae);
    });
  }
  var ce = v(ge, 2);
  {
    var we = (fe) => {
      var me = cy(), Ee = f(me);
      L(() => C(Ee, `That did not work: ${e(u) ?? ""}`)), w(fe, me);
    };
    K(ce, (fe) => {
      e(u) && fe(we);
    });
  }
  var Ze = v(ce, 2);
  Et(Ze, 23, () => e(o), (fe) => fe.s, (fe, me, Ee) => {
    var Fe = gy();
    let at, vt;
    var At = f(Fe);
    {
      var oe = (He) => {
        var Le = uy(), ut = v(f(Le), 2);
        {
          var gt = (St) => {
            var ft = fn("Hidden from Claude");
            w(St, ft);
          };
          K(ut, (St) => {
            e(s).list !== "rules" && St(gt);
          });
        }
        w(He, Le);
      }, ee = (He) => {
        var Le = fy(), ut = Je(Le), gt = v(ut, 2);
        {
          var St = (ft) => {
            var V = dy();
            w(ft, V);
          };
          K(gt, (ft) => {
            e(me).hidden && e(s).list !== "rules" && ft(St);
          });
        }
        L((ft) => ve(ut, "src", ft), [() => ou(e(me), { show: e(b) })]), w(He, Le);
      }, Te = (He) => {
        var Le = hy(), ut = f(Le);
        L(() => C(ut, e(me).name ?? "No preview")), w(He, Le);
      };
      K(At, (He) => {
        e(me).hidden && !e(b) ? He(oe) : e(me).th ? He(ee, 1) : He(Te, -1);
      });
    }
    var De = v(At, 2);
    {
      var ct = (He) => {
        var Le = vy(), ut = f(Le);
        L((gt) => C(ut, gt), [() => lu(e(me))]), w(He, Le);
      }, yt = /* @__PURE__ */ W(() => lu(e(me)));
      K(De, (He) => {
        e(yt) && He(ct);
      });
    }
    L(
      (He, Le, ut) => {
        at = Ke(Fe, 1, "photo svelte-g686va", null, at, He), ve(Fe, "aria-pressed", Le), ve(Fe, "aria-label", `${e(me).name ?? "Unnamed" ?? ""}${e(me).hidden ? ", hidden from Claude" : ""}`), ve(Fe, "title", e(me).name), vt = Xt(Fe, "", vt, ut);
      },
      [
        () => ({
          hidden: e(me).hidden,
          selected: e(k).includes(e(me).s)
        }),
        () => e(z) ? e(k).includes(e(me).s) : e(me).hidden,
        () => ({
          "--shape": ny(e(me)),
          "background-image": e(me).hidden && !e(b) && e(me).th ? `url(${Ai(e(me).th)})` : null
        })
      ]
    ), Z("click", Fe, (He) => P(He, e(Ee))), Ct("pointerenter", Fe, (He) => N(He, e(me))), Ct("pointerleave", Fe, B), Z("contextmenu", Fe, (He) => {
      He.preventDefault(), B(), _(A, { x: He.clientX, y: He.clientY, s: e(me).s });
    }), w(fe, Fe);
  });
  var tt = v(Ze, 2);
  {
    var Ge = (fe) => {
      var me = py();
      w(fe, me);
    }, Ne = (fe) => {
      var me = my(), Ee = f(me);
      L(() => C(Ee, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), w(fe, me);
    };
    K(tt, (fe) => {
      e(c) ? fe(Ge) : !e(o).length && !e(u) && fe(Ne, 1);
    });
  }
  var Qe = v(tt, 2);
  Kn(Qe, (fe) => _(m, fe), () => e(m));
  var Me = v(ne, 2);
  {
    var Xe = (fe) => {
      var me = ha(), Ee = Je(me);
      vo(Ee, () => e(A), (Fe) => {
        {
          let at = /* @__PURE__ */ W(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((vt) => () => j([vt]))(e(A).s)
            }
          ]);
          Ti(Fe, {
            get x() {
              return e(A).x;
            },
            get y() {
              return e(A).y;
            },
            get items() {
              return e(at);
            },
            onclose: () => _(A, null)
          });
        }
      }), w(fe, me);
    };
    K(Me, (fe) => {
      e(A) && fe(Xe);
    });
  }
  var ot = v(Me, 2);
  {
    var wt = (fe) => {
      var me = wy(), Ee = f(me);
      {
        var Fe = (vt) => {
          var At = _y(), oe = f(At);
          L(() => C(oe, e(S))), w(vt, At);
        }, at = (vt) => {
          var At = by(), oe = Je(At), ee = f(oe), Te = v(oe, 2), De = f(Te), ct = v(Te, 2);
          L(
            (yt) => {
              C(ee, `${yt ?? ""} selected`), C(De, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => pt(e(k).length)]
          ), Z("click", Te, () => j(e(k))), Z("click", ct, () => _(k, [])), w(vt, At);
        };
        K(Ee, (vt) => {
          e(S) ? vt(Fe) : vt(at, -1);
        });
      }
      w(fe, me);
    };
    K(ot, (fe) => {
      (e(k).length || e(S)) && fe(wt);
    });
  }
  var Ie = v(ot, 2);
  {
    var Ve = (fe) => {
      var me = yy();
      let Ee;
      L(() => {
        ve(me, "src", e(p).src), Ee = Xt(me, "", Ee, {
          left: `${e(p).x ?? ""}px`,
          top: `${e(p).y ?? ""}px`
        });
      }), w(fe, me);
    };
    K(Ie, (fe) => {
      e(p) && fe(Ve);
    });
  }
  L(() => {
    ve(G, "aria-pressed", e(b)), C($, e(b) ? "Blur hidden photos" : "Show hidden photos"), C(he, `${e(s).about ?? ""} `);
  }), Z("click", G, () => e(b) ? O() : _(b, !0)), w(n, U), jt();
}
Wt(["click", "contextmenu"]);
var Sy = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), My = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), Ey = /* @__PURE__ */ M("<div></div> <!>", 1);
function oi(n, t) {
  Ft(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked"), o = se(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ Q(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(g, k) {
    if (g.pointerType !== "mouse") return;
    const S = g.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const A = S.right + 340 < document.documentElement.clientWidth;
        _(
          i,
          {
            s: k.s,
            x: A ? S.right + 10 : S.left - 330,
            y: Math.max(10, Math.min(S.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(c), _(i, null);
  }
  Pt(() => () => clearTimeout(c));
  var m = Ey();
  Ct("scroll", pn, d);
  var h = Je(m);
  let p;
  Et(h, 23, () => t.faces, (g) => g.id, (g, k, S) => {
    var A = Sy();
    let z;
    var I = f(A);
    L(
      (T, P, j) => {
        ve(A, "aria-pressed", T), ve(A, "aria-label", `Face ${e(S) + 1}${P ?? ""}`), z = Ke(A, 1, "svelte-1v0n1ex", null, z, j), ve(I, "src", `/f/${e(k).id ?? ""}`);
      },
      [
        () => a().has(e(k).id),
        () => a().has(e(k).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(k).id) })
      ]
    ), Z("click", A, () => r()(e(k))), Ct("pointerenter", A, (T) => u(T, e(k))), Ct("pointerleave", A, d), w(g, A);
  });
  var x = v(h, 2);
  {
    var b = (g) => {
      var k = My();
      let S;
      L(
        (A) => {
          ve(k, "src", A), S = Xt(k, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Ms(e(i).s)]
      ), w(g, k);
    };
    K(x, (g) => {
      e(i) && g(b);
    });
  }
  L(() => p = Ke(h, 1, "faces svelte-1v0n1ex", null, p, { good: o() })), w(n, m), jt();
}
Wt(["click"]);
const iu = 40;
function Ty(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Rr = (n) => n.trim().split(/\s+/).join(" ");
function Ay(n, t, a, r) {
  return r.size ? { action: "name", name: Rr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Rr(n), grp: t.grp };
}
const Ry = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Py(n) {
  return Ry.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function cu(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function li(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var zy = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Oy = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Ly = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function uu(n, t) {
  Ft(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Q(Gt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Jt.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), Rr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Ay(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = Ly(), u = f(c);
  Et(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, P) => {
    var j = zy();
    L(() => ve(j, "src", `/f/${P ?? ""}`)), w(T, j);
  });
  var d = v(u, 2), m = f(d), h = v(m, 2), p = v(d, 2), x = f(p), b = f(x), g = v(x, 2), k = f(g), S = v(g, 2), A = f(S), z = v(p, 2);
  {
    var I = (T) => {
      var P = Oy(), j = f(P), D = f(j), O = v(j, 2);
      oi(O, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (N) => _(o, li(e(o), N.id), !0)
      }), L((N) => C(D, N), [
        () => e(o).size ? `${pt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), w(T, P);
    };
    K(z, (T) => {
      e(s) && T(I);
    });
  }
  L(
    (T, P) => {
      ve(m, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(m, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, C(b, `${P ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(g, "aria-expanded", e(s) !== null), C(k, e(s) ? "Hide them" : "See them all"), S.disabled = a(), C(A, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Rr(e(r)),
      () => pt(t.group.photos)
    ]
  ), Ct("submit", d, i), go(m, () => e(r), (T) => _(r, T)), Z("click", g, l), Z("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), w(n, c), jt();
}
Wt(["click"]);
var Cy = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Ny = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Iy = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), Dy = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), du = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Fy = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), fu = /* @__PURE__ */ M("<button> </button>"), jy = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), By = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Hy = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), qy = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function Wy(n, t) {
  Ft(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Q(Gt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(""), u = /* @__PURE__ */ Q(!1);
  Pt(() => {
    t.version;
    const q = t.person.id;
    let ne = !0;
    return Jt.faces({ person: q }).then(
      (le) => {
        ne && (_(r, le.faces), _(s, le.wrong), _(o, cu(e(o), e(r)), !0), _(l, cu(e(l), e(s)), !0));
      },
      (le) => ne && t.onfail(le)
    ), () => ne = !1;
  });
  const d = /* @__PURE__ */ W(() => Py(e(r) ?? [])), m = (q) => _(o, li(e(o), q.id), !0);
  async function h(q) {
    await t.onanswer(q) && (_(o, /* @__PURE__ */ new Set(), !0), _(i, ""));
  }
  async function p(q) {
    q.preventDefault();
    const ne = Rr(e(c));
    if (!ne || ne === t.person.name) return _(u, !1);
    const le = t.people.find((X) => X.id !== t.person.id && X.name.toLowerCase() === ne.toLowerCase());
    le && !confirm(`${le.name} is already here. Make ${t.person.name} and ${le.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ne }) && _(u, !1);
  }
  function x() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (q) => t.onanswer({ action: "yes", person: t.person.id, faces: q });
  var g = qy(), k = Je(g), S = f(k);
  {
    var A = (q) => {
      var ne = Cy(), le = f(ne);
      di(le);
      var X = v(le, 2), re = v(X, 2);
      L(() => X.disabled = a()), Ct("submit", ne, p), go(le, () => e(c), (ye) => _(c, ye)), Z("click", re, () => _(u, !1)), w(q, ne);
    }, z = (q) => {
      var ne = Ny(), le = Je(ne), X = f(le), re = v(le, 2), ye = f(re), H = v(re, 2), G = v(H, 2);
      L(
        ($) => {
          C(X, t.person.name), C(ye, `See ${$ ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), G.disabled = a();
        },
        [() => pt(t.person.photos)]
      ), Z("click", re, () => location.assign(`/?person=${t.person.id}`)), Z("click", H, () => (_(c, t.person.name, !0), _(u, !0))), Z("click", G, x), w(q, ne);
    };
    K(S, (q) => {
      e(u) ? q(A) : q(z, -1);
    });
  }
  var I = v(k, 2);
  {
    var T = (q) => {
      var ne = Iy();
      w(q, ne);
    }, P = (q) => {
      var ne = Dy(), le = f(ne);
      L(() => C(le, `No faces are ${t.person.name ?? ""}’s any more.`)), w(q, ne);
    }, j = (q) => {
      var ne = Fy(), le = Je(ne), X = f(le);
      Et(X, 17, () => e(d), ($) => $.level, ($, J) => {
        var he = du(), ke = f(he), de = v(ke), ie = f(de);
        L(
          (_e) => {
            C(ke, `${e(J).title ?? ""} `), C(ie, _e);
          },
          [() => pt(e(J).faces.length)]
        ), Z("click", he, () => document.getElementById(e(J).level)?.scrollIntoView({ behavior: "smooth" })), w($, he);
      });
      var re = v(X, 2);
      {
        var ye = ($) => {
          var J = du(), he = f(J), ke = v(he), de = f(ke);
          L(
            (ie) => {
              C(he, `Not ${t.person.name ?? ""} `), C(de, ie);
            },
            [() => pt(e(s).length)]
          ), Z("click", J, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), w($, J);
        };
        K(re, ($) => {
          e(s).length && $(ye);
        });
      }
      var H = v(le, 2), G = f(H);
      L(() => C(G, `Press the ones that are not ${t.person.name ?? ""}.`)), w(q, ne);
    };
    K(I, (q) => {
      e(r) === null ? q(T) : e(d).length ? q(j, -1) : q(P, 1);
    });
  }
  var D = v(I, 2);
  Et(D, 17, () => e(d), (q) => q.level, (q, ne) => {
    const le = /* @__PURE__ */ W(() => e(ne).faces.filter((de) => !e(o).has(de.id)).map((de) => de.id));
    var X = jy(), re = f(X), ye = f(re), H = f(ye), G = v(ye, 2);
    {
      var $ = (de) => {
        var ie = fu(), _e = f(ie);
        L(() => {
          ie.disabled = a() || !e(le).length, C(_e, e(le).length < e(ne).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Z("click", ie, () => b(e(le))), w(de, ie);
      };
      K(G, (de) => {
        e(ne).level !== "said" && de($);
      });
    }
    var J = v(re, 2), he = f(J), ke = v(J, 2);
    oi(ke, {
      get faces() {
        return e(ne).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: m
    }), L(() => {
      ve(X, "id", e(ne).level), C(H, e(ne).title), C(he, e(ne).about);
    }), w(q, X);
  });
  var O = v(D, 2);
  {
    var N = (q) => {
      var ne = By(), le = f(ne), X = f(le), re = f(X), ye = v(X, 2);
      {
        var H = (he) => {
          var ke = fu(), de = f(ke);
          L(
            (ie) => {
              ke.disabled = a(), C(de, `${ie ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${pt(e(l).size)} are`
            ]
          ), Z("click", ke, () => b([...e(l)])), w(he, ke);
        };
        K(ye, (he) => {
          e(l).size && he(H);
        });
      }
      var G = v(le, 2), $ = f(G), J = v(G, 2);
      oi(J, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (he) => _(l, li(e(l), he.id), !0)
      }), L(() => {
        C(re, `Not ${t.person.name ?? ""}`), C($, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), w(q, ne);
    };
    K(O, (q) => {
      e(s).length && q(N);
    });
  }
  var B = v(O, 2);
  {
    var U = (q) => {
      var ne = Hy(), le = f(ne), X = f(le), re = v(le, 2), ye = f(re), H = v(re, 2), G = v(H, 2), $ = v(G, 2);
      L(
        (J, he) => {
          C(X, J), re.disabled = a(), C(ye, `Not ${t.person.name ?? ""}`), G.disabled = he;
        },
        [
          () => pt(e(o).size),
          () => a() || !Rr(e(i))
        ]
      ), Ct("submit", ne, (J) => {
        J.preventDefault(), Rr(e(i)) && h({
          action: "name",
          name: Rr(e(i)),
          faces: [...e(o)]
        });
      }), Z("click", re, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), go(H, () => e(i), (J) => _(i, J)), Z("click", $, () => _(o, /* @__PURE__ */ new Set(), !0)), w(q, ne);
    };
    K(B, (q) => {
      e(o).size && q(U);
    });
  }
  w(n, g), jt();
}
Wt(["click"]);
var Yy = /* @__PURE__ */ M("<option></option>"), Uy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), Ky = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Gy = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), Xy = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), Vy = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Jy = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Zy = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Qy = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), $y = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), e2 = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), t2 = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), n2 = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), a2 = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), r2 = /* @__PURE__ */ M("<button>Show more</button>"), s2 = /* @__PURE__ */ M("<button> </button>"), o2 = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), l2 = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function i2(n, t) {
  Ft(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(""), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(Gt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Q(Gt(iu)), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(!1);
  const m = /* @__PURE__ */ W(() => e(r)?.people.find((X) => X.id === e(i)) ?? null), h = /* @__PURE__ */ W(() => Ty(e(r)?.groups ?? [])), p = /* @__PURE__ */ W(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (X) => _(s, X.message, !0);
  let b = 0;
  async function g() {
    clearTimeout(b);
    try {
      _(r, await Jt.people()), gi(l);
    } catch (X) {
      x(X);
    }
    e(r)?.matching && (b = setTimeout(g, 1200));
  }
  async function k(X) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: re } = await Jt.name(X);
      return await g(), X.action === "rename" && S(re, !0), !0;
    } catch (re) {
      return x(re), !1;
    } finally {
      _(o, !1);
    }
  }
  function S(X, re = !1) {
    const ye = X ? `/people?who=${X}` : "/people";
    re ? history.replaceState(null, "", ye) : history.pushState(null, "", ye), _(i, X, !0), scrollTo(0, 0);
  }
  wn(() => {
    g();
    const X = ({ data: re }) => re.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", X), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", X);
    };
  }), Pt(() => {
    document.title = e(m) ? `${e(m).name} · People` : "People";
  });
  var A = l2();
  Ct("popstate", pn, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = Je(A);
  fl(z, { title: "People" });
  var I = v(z, 2);
  Et(I, 21, () => e(r)?.people ?? [], (X) => X.id, (X, re) => {
    var ye = Yy(), H = {};
    L(() => {
      H !== (H = e(re).name) && (ye.value = (ye.__value = e(re).name) ?? "");
    }), w(X, ye);
  });
  var T = v(I, 2), P = f(T);
  {
    var j = (X) => {
      var re = Uy(), ye = f(re);
      L(() => C(ye, `That did not work: ${e(s) ?? ""}`)), w(X, re);
    };
    K(P, (X) => {
      e(s) && X(j);
    });
  }
  var D = v(P, 2);
  {
    var O = (X) => {
      var re = Ky();
      w(X, re);
    };
    K(D, (X) => {
      e(r)?.failed && X(O);
    });
  }
  var N = v(D, 2);
  {
    var B = (X) => {
      var re = ha(), ye = Je(re);
      {
        var H = (G) => {
          var $ = Gy();
          w(G, $);
        };
        K(ye, (G) => {
          e(s) || G(H);
        });
      }
      w(X, re);
    }, U = (X) => {
      var re = Xy();
      w(X, re);
    }, q = (X) => {
      var re = Vy();
      w(X, re);
    }, ne = (X) => {
      var re = Jy(), ye = Je(re), H = v(ye, 2);
      vo(H, () => e(m).id, (G) => {
        Wy(G, {
          get person() {
            return e(m);
          },
          get people() {
            return e(r).people;
          },
          get version() {
            return e(l);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      }), Z("click", ye, () => S(null)), w(X, re);
    }, le = (X) => {
      var re = o2(), ye = Je(re);
      {
        var H = (Me) => {
          var Xe = t2();
          Et(Xe, 21, () => e(r).people, (ot) => ot.id, (ot, wt) => {
            var Ie = e2(), Ve = f(Ie);
            {
              var fe = (ee) => {
                var Te = Zy();
                L(() => ve(Te, "src", `/f/${e(wt).face ?? ""}`)), w(ee, Te);
              }, me = (ee) => {
                var Te = Qy();
                w(ee, Te);
              };
              K(Ve, (ee) => {
                e(wt).face ? ee(fe) : ee(me, -1);
              });
            }
            var Ee = v(Ve, 2), Fe = f(Ee), at = v(Ee, 2), vt = f(at), At = v(at, 2);
            {
              var oe = (ee) => {
                var Te = $y(), De = f(Te);
                L((ct) => C(De, `${ct ?? ""} to check`), [() => pt(e(wt).unsure)]), w(ee, Te);
              };
              K(At, (ee) => {
                e(wt).unsure && ee(oe);
              });
            }
            L(
              (ee) => {
                C(Fe, e(wt).name), C(vt, `${ee ?? ""} ${e(wt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => pt(e(wt).photos)]
            ), Z("click", Ie, () => S(e(wt).id)), w(ot, Ie);
          }), w(Me, Xe);
        };
        K(ye, (Me) => {
          e(r).people.length && Me(H);
        });
      }
      var G = v(ye, 2);
      {
        var $ = (Me) => {
          var Xe = a2(), ot = v(f(Xe), 4);
          Et(ot, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Ve) => Ve.grp, (Ve, fe) => {
            uu(Ve, {
              get group() {
                return e(fe);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var wt = v(ot, 2);
          {
            var Ie = (Ve) => {
              var fe = n2(), me = f(fe), Ee = f(me);
              L((Fe) => C(Ee, `Show all ${Fe ?? ""}`), [() => pt(e(h).pets.length)]), Z("click", me, () => _(d, !0)), w(Ve, fe);
            };
            K(wt, (Ve) => {
              e(h).pets.length > a && !e(d) && Ve(Ie);
            });
          }
          w(Me, Xe);
        };
        K(G, (Me) => {
          e(h).pets.length && Me($);
        });
      }
      var J = v(G, 2), he = f(J), ke = f(he), de = v(he, 2), ie = f(de);
      {
        var _e = (Me) => {
          var Xe = fn("Finding more photos of the people you named…");
          w(Me, Xe);
        }, We = (Me) => {
          var Xe = fn();
          L((ot) => C(Xe, `${ot ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => pt(e(h).likely.length)]), w(Me, Xe);
        }, ge = (Me) => {
          var Xe = fn("Everybody you seem to know has a name.");
          w(Me, Xe);
        };
        K(ie, (Me) => {
          e(r).matching ? Me(_e) : e(h).likely.length ? Me(We, 1) : Me(ge, -1);
        });
      }
      var Ae = v(ie, 2);
      {
        var ce = (Me) => {
          var Xe = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          w(Me, Xe);
        };
        K(Ae, (Me) => {
          gn && Me(ce);
        });
      }
      var we = v(de, 2);
      Et(we, 17, () => e(p).slice(0, e(c)), (Me) => Me.grp, (Me, Xe) => {
        uu(Me, {
          get group() {
            return e(Xe);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Ze = v(we, 2), tt = f(Ze);
      {
        var Ge = (Me) => {
          var Xe = r2();
          Z("click", Xe, () => _(c, e(c) + iu)), w(Me, Xe);
        };
        K(tt, (Me) => {
          e(p).length > e(c) && Me(Ge);
        });
      }
      var Ne = v(tt, 2);
      {
        var Qe = (Me) => {
          var Xe = s2(), ot = f(Xe);
          L((wt) => C(ot, `Include ${wt ?? ""} who look like strangers`), [() => pt(e(h).others.length)]), Z("click", Xe, () => _(u, !0)), w(Me, Xe);
        };
        K(Ne, (Me) => {
          e(h).others.length && !e(u) && Me(Qe);
        });
      }
      L(() => C(ke, e(r).people.length ? "Who else is here" : "Who is here")), w(X, re);
    };
    K(N, (X) => {
      e(r) === null ? X(B) : !e(r).ready && gn ? X(U, 1) : e(r).ready ? e(m) ? X(ne, 3) : X(le, -1) : X(q, 2);
    });
  }
  w(n, A), jt();
}
Wt(["click"]);
rg();
Mi();
const c2 = { "/add": np, "/people": i2, "/out": ky };
ph(c2[location.pathname] ?? $w, { target: document.getElementById("app") });
